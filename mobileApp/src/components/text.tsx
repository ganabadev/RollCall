import { Text, View, Pressable } from "react-native";

export default function Test() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background">
      <View className="rounded-2xl border border-border bg-surface p-4">
        <Text className="font-inter-semibold text-lg text-foreground">
          Mathematics 101
        </Text>
        <Text className="font-inter text-muted">32 students</Text>
        <View className="my-2 flex-row gap-4">
          <Text className="font-inter-medium text-present">Present 28</Text>
          <Text className="font-inter-medium text-late">Late 2</Text>
          <Text className="font-inter-medium text-absent">Absent 2</Text>
        </View>
        <Pressable className="items-center rounded-xl bg-accent py-3">
          <Text className="font-inter-semibold text-accent-foreground">
            Mark Attendance
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
