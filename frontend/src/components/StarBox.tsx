import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Matter from 'matter-js';
import { Box, RText } from './ui-kit';

interface StarBoxProps {
  starCount: number;
}

interface StarEntity {
  body: Matter.Body;
  id: string;
}

const StarBox: React.FC<StarBoxProps> = ({ starCount }) => {
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const starsRef = useRef<StarEntity[]>([]);
  const wallsRef = useRef<Matter.Body[]>([]);
  const previousCountRef = useRef(0);
  const [dimensions, setDimensions] = useState({ width: 300, height: 300 });
  const [starPositions, setStarPositions] = useState<{ [key: string]: { x: number; y: number; angle: number } }>({});
  const animationFrameRef = useRef<number | null>(null);

  // Initialize physics engine
  useEffect(() => {
    const { width, height } = dimensions;
    
    // Create engine
    const engine = Matter.Engine.create({
      enableSleeping: false,
      positionIterations: 10,
      velocityIterations: 10,
      gravity: {
        x: 0,
        y: 0.8, // Gravity strength
        scale: 0.001,
      },
    });
    engineRef.current = engine;
    
    // Create world bounds (walls)
    const wallThickness = 1000;
    const walls = [
      // Ground
      Matter.Bodies.rectangle(width / 2, height + wallThickness / 2, width + 200, wallThickness, {
        isStatic: true,
        render: { visible: false },
        friction: 0.5,
        restitution: 0.2,
      }),
      // Left wall
      Matter.Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 4, {
        isStatic: true,
        render: { visible: false },
        friction: 0.5,
        restitution: 0.2,
      }),
      // Right wall
      Matter.Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 4, {
        isStatic: true,
        render: { visible: false },
        friction: 0.5,
        restitution: 0.2,
      }),
    ];
    
    wallsRef.current = walls;
    Matter.World.add(engine.world, walls);
    
    // Create runner
    const runner = Matter.Runner.create();
    runnerRef.current = runner;
    Matter.Runner.run(runner, engine);
    
    // Animation loop to update positions
    const updatePositions = () => {
      if (!engineRef.current) return;
      
      const positions: { [key: string]: { x: number; y: number; angle: number } } = {};
      starsRef.current.forEach((star) => {
        positions[star.id] = {
          x: star.body.position.x,
          y: star.body.position.y,
          angle: star.body.angle,
        };
      });
      setStarPositions(positions);
      
      animationFrameRef.current = requestAnimationFrame(updatePositions);
    };
    updatePositions();
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (runnerRef.current) {
        Matter.Runner.stop(runnerRef.current);
      }
      if (engineRef.current) {
        Matter.Engine.clear(engineRef.current);
      }
    };
  }, [dimensions]);

  // Update walls when dimensions change
  useEffect(() => {
    if (!engineRef.current || wallsRef.current.length === 0) return;
    
    const { width, height } = dimensions;
    const wallThickness = 1000;
    
    // Remove old walls
    Matter.World.remove(engineRef.current.world, wallsRef.current);
    
    // Create new walls
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + wallThickness / 2, width + 200, wallThickness, {
        isStatic: true,
        render: { visible: false },
        friction: 0.5,
        restitution: 0.2,
      }),
      Matter.Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 4, {
        isStatic: true,
        render: { visible: false },
        friction: 0.5,
        restitution: 0.2,
      }),
      Matter.Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 4, {
        isStatic: true,
        render: { visible: false },
        friction: 0.5,
        restitution: 0.2,
      }),
    ];
    
    wallsRef.current = walls;
    Matter.World.add(engineRef.current.world, walls);
  }, [dimensions]);

  // Add/remove stars based on count
  useEffect(() => {
    if (!engineRef.current) return;
    
    const newStarsNeeded = starCount - previousCountRef.current;
    const engine = engineRef.current;
    const { width } = dimensions;
    
    if (newStarsNeeded > 0) {
      // Add new stars
      for (let i = 0; i < newStarsNeeded; i++) {
        const x = Math.random() * (width - 40) + 20;
        const y = -30 - (i * 50); // Stagger drop height
        
        const star = Matter.Bodies.polygon(x, y, 5, 25, {
          restitution: 0.4,
          friction: 0.1,
          density: 0.001,
          render: {
            fillStyle: '#fbbf24',
            strokeStyle: '#d97706',
            lineWidth: 2,
          },
        });
        
        // Rotate star randomly
        Matter.Body.rotate(star, Math.random() * Math.PI * 2);
        Matter.Body.setAngularVelocity(star, (Math.random() - 0.5) * 0.1);
        
        const starId = `star-${Date.now()}-${i}-${Math.random()}`;
        const starEntity: StarEntity = {
          body: star,
          id: starId,
        };
        
        starsRef.current.push(starEntity);
        Matter.World.add(engine.world, star);
      }
    } else if (newStarsNeeded < 0) {
      // Remove stars (remove from end)
      const removeCount = Math.abs(newStarsNeeded);
      for (let i = 0; i < removeCount && starsRef.current.length > 0; i++) {
        const starEntity = starsRef.current.pop();
        if (starEntity) {
          Matter.World.remove(engine.world, starEntity.body);
        }
      }
    }
    
    previousCountRef.current = starCount;
  }, [starCount, dimensions]);

  return (
    <Box
      style={[styles.container, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}
      borderRadius="2x"
      borderWidth={4}
      borderColor="white"
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        if (width > 0 && height > 0 && (width !== dimensions.width || height !== dimensions.height)) {
          setDimensions({ width, height });
        }
      }}
    >
      <View style={[styles.physicsContainer, { width: dimensions.width, height: dimensions.height }]}>
        {starsRef.current.map((starEntity) => {
          const position = starPositions[starEntity.id];
          if (!position) return null;
          
          return (
            <View
              key={starEntity.id}
              style={[
                styles.star,
                {
                  left: position.x - 15,
                  top: position.y - 15,
                  transform: [{ rotate: `${position.angle}rad` }],
                },
              ]}
            >
              <RText type="h2" style={{ color: '#fbbf24' }}>⭐</RText>
            </View>
          );
        })}
      </View>
      <Box style={styles.labelContainer} marginTop="2x">
        <RText type="l2" style={{ color: '#94a3b8' }} fontWeight="bold" align="center">
          Collect stars here!
        </RText>
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 300,
    position: 'relative',
    overflow: 'hidden',
  },
  physicsContainer: {
    flex: 1,
    position: 'relative',
  },
  star: {
    position: 'absolute',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelContainer: {
    paddingBottom: 8,
  },
});

export default StarBox;
