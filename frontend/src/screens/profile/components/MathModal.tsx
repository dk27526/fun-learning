import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Modal, Pressable, StyleSheet, TextInput, View } from "react-native";
import { Box, RText, Space } from "@/components/ui-kit";
import { Entypo, Feather } from "@expo/vector-icons";

type Props = {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

type Question = {
  label: string;
  answer: number;
};

const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const buildQuestion = (): Question => {
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  const isMultiply = Math.random() > 0.5;

  if (isMultiply) {
    return { label: `${a} × ${b}`, answer: a * b };
  }
  const product = a * b;
  return { label: `${product} ÷ ${a}`, answer: b };
};

const MathModal: React.FC<Props> = ({ visible, onClose, onSuccess }) => {
  const [question, setQuestion] = useState<Question>(buildQuestion());
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setQuestion(buildQuestion());
      setInput("");
      setError("");
    }
  }, [visible]);

  const numericAnswer = useMemo(() => {
    const value = parseInt(input.trim(), 10);
    return Number.isFinite(value) ? value : null;
  }, [input]);

  const handleSubmit = () => {
    if (numericAnswer === null) {
      setError("Please enter a number.");
      return;
    }
    if (numericAnswer !== question.answer) {
      setError("Try again!");
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start(() => {
        setQuestion(buildQuestion());
        setInput("");
      });
      return;
    }
    onSuccess();
    onClose();
  };

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => void 0}>
          <Pressable onPress={onClose} style={styles.closeIcon}>
            <Entypo name="cross" size={24} color="gray" />
          </Pressable>
          <View style={styles.lockIcon}>
            <Feather name="lock" size={24} color="#6267f1" />
          </View>
          <Space size="1x" />
          <RText type="h6" fontWeight="bold" color="black" align="center">
            Cần quyền của bố mẹ để tiếp tục!
          </RText>
          <RText type="l2" color="gray" align="center">
            Giải để tiếp tục
          </RText>
          <Space size="3x" />
          <Animated.View style={[styles.questionBox, { transform: [{ translateX: shakeAnim }] }]}>
            <RText type="h3" fontWeight="bold" color="black">
              {question.label} = ?
            </RText>
          </Animated.View>
          <Space size="3x" />
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Câu trả lời của bạn"
            placeholderTextColor="#94a3b8"
            keyboardType="number-pad"
            style={styles.input}
          />
          {!!error && (
            <RText type="l3" color="red">
              {error}
            </RText>
          )}
          <Space size="3x" />
          <Box
            onPress={handleSubmit}
            paddingVertical="3x"
            paddingHorizontal="4x"
            borderRadius="3x"
            backgroundColor="blue500"
            alignItems="center"
          >
            <RText type="h6" fontWeight="bold" color="white">
              Xác nhận
            </RText>
          </Box>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
  },
  questionBox: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
  },
  input: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: "#94a3b8",
    color: "#0f172a",
    textAlign: "center",
    fontSize: 20,
  },
  lockIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#e1e6fe",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  closeIcon: {
    padding: 8,
    position: 'absolute',
    top: 10,
    right: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 100,
    marginRight: 8,
  },
});

export default MathModal;
