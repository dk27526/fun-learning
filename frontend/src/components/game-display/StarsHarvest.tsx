import React, { useRef, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { LinearGradient } from 'expo-linear-gradient';

interface StarsHarvestProps {
  score: number;
  size?: number;
  boxWidth?: number | string;
  boxHeight?: number;
}

const getStarBoxHTML = () => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<script src="https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.20.0/matter.min.js"></script>

<style>
  html, body {
    width: 100%;
    height: 100%;
    margin: 0;
    overflow: hidden;
    background: transparent;
  }
  #scene {
    width: 100%;
    height: 100%;
  }
</style>
</head>
<body>
<div id="scene"></div>

<script>
(function() {
  const scene = document.getElementById('scene');
  let engine, render;
  let stars = [];
  let previousCount = 0;
  let ready = false;

  function init() {
    const Engine = Matter.Engine;
    const Render = Matter.Render;
    const Runner = Matter.Runner;
    const Bodies = Matter.Bodies;
    const Composite = Matter.Composite;

    engine = Engine.create();
    const world = engine.world;

    const width = scene.clientWidth || 300;
    const height = scene.clientHeight || 300;

    render = Render.create({
      element: scene,
      engine,
      options: {
        width,
        height,
        background: 'transparent',
        wireframes: false,
        pixelRatio: window.devicePixelRatio || 1
      },
    });

    Render.run(render);
    Runner.run(Runner.create(), engine);

    const wallOptions = { isStatic: true, render: { visible: false } };

    Composite.add(world, [
      Bodies.rectangle(width / 2, height + 50, width, 100, wallOptions),
      Bodies.rectangle(-50, height / 2, 100, height, wallOptions),
      Bodies.rectangle(width + 50, height / 2, 100, height, wallOptions),
    ]);

    ready = true;

    sendToRN({ type: 'ready' });
  }

  function updateStars(count) {
    if (!ready) return;

    const Composite = Matter.Composite;
    const Bodies = Matter.Bodies;
    const Common = Matter.Common;

    const diff = count - previousCount;

    if (diff > 0) {
      for (let i = 0; i < diff; i++) {
        const STAR_RADIUS = 28;
        const STAR_PADDING = STAR_RADIUS + 8;
        const star = Bodies.polygon(
          Common.random(STAR_PADDING, render.options.width - STAR_PADDING),
          -50,
          5,
          STAR_RADIUS,
          {
            restitution: 0.6,
            friction: 0.1,
            render: {
              fillStyle: '#fbbf24',
              strokeStyle: '#d97706',
              lineWidth: 3,
            },
          }
        );
        Composite.add(engine.world, star);
        stars.push(star);
      }
    }

    if (diff < 0) {
      for (let i = 0; i < Math.abs(diff); i++) {
        const s = stars.pop();
        s && Composite.remove(engine.world, s);
      }
    }

    previousCount = count;
  }

  function sendToRN(data) {
    window.ReactNativeWebView &&
      window.ReactNativeWebView.postMessage(JSON.stringify(data));
  }

  function onMessage(event) {
    try {
      const data = JSON.parse(event.data);
      if (data.type === 'updateStarCount') {
        updateStars(data.starCount);
      }
    } catch (e) {}
  }

  document.addEventListener('message', onMessage);
  window.addEventListener('message', onMessage);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
</script>
</body>
</html>`;
};

export const StarsHarvest: React.FC<StarsHarvestProps> = ({
  score,
  size,
  boxWidth,
  boxHeight,
}) => {
  const webViewRef = useRef<WebView>(null);

  // Update WebView when score changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (webViewRef.current) {
        const message = JSON.stringify({
          type: 'updateStarCount',
          starCount: score,
        });
        webViewRef.current.injectJavaScript(`
          (function() {
            if (window.updateStarCountGlobal) {
              window.updateStarCountGlobal(${score});
            } else {
              window.postMessage(${JSON.stringify(message)}, '*');
            }
          })();
          true;
        `);
        webViewRef.current.postMessage(message);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [score]);

  return (
    <LinearGradient
      colors={['#C875FF', '#FFCCF7']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={[
        styles.starBoxContainer,
        size ? { width: size, maxWidth: size, height: size } : null,
        boxWidth ? { width: boxWidth as any } : null,
        boxHeight ? { height: boxHeight } : null,
      ]}
    >
      <WebView
        ref={webViewRef}
        source={{ html: getStarBoxHTML() }}
        style={styles.webView}
        // pointerEvents="none"
        javaScriptEnabled={true}
        domStorageEnabled={true}
        originWhitelist={['*']}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        onLoadEnd={() => {
          setTimeout(() => {
            if (webViewRef.current) {
              const message = JSON.stringify({
                type: 'updateStarCount',
                starCount: score,
              });
              webViewRef.current.injectJavaScript(`
                (function() {
                  if (window.updateStarCountGlobal) {
                    window.updateStarCountGlobal(${score});
                  } else {
                    window.postMessage(${JSON.stringify(message)}, '*');
                  }
                })();
                true;
              `);
              webViewRef.current.postMessage(message);
            }
          }, 2500);
        }}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
        }}
        onHttpError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView HTTP error: ', nativeEvent);
        }}
        onMessage={(event) => {
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === 'debug') {
              console.log('[WebView Debug]', data.message, data.data || '');
            } else if (data.type === 'ready') {
              console.log('[WebView] Ready');
            }
          } catch (e) {
            console.log('[WebView]', event.nativeEvent.data);
          }
        }}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  starBoxContainer: {
    width: '100%',
    aspectRatio: 1,
    maxWidth: 380,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  webView: {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
});
