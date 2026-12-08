import { ScrollView, Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BottomTabInset, MaxContentWidth } from "@/constants/theme";

const classes = [
  { id: "1", name: "Mathematics 101", time: "8:00 AM", students: 32 },
  { id: "2", name: "Physics 201", time: "10:30 AM", students: 28 },
  { id: "3", name: "Chemistry Lab", time: "1:00 PM", students: 24 },
];

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <View className="flex-1 rounded-2xl border border-border bg-surface p-4">
      <Text className={`font-inter-bold text-2xl ${color}`}>{value}</Text>
      <Text className="font-inter text-sm text-muted">{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        contentContainerStyle={{
          padding: 24,
          paddingBottom: BottomTabInset + 24,
          maxWidth: MaxContentWidth,
          width: "100%",
          alignSelf: "center",
          gap: 24,
        }}
      >
        <View>
          <Text className="font-inter text-sm text-muted">Good morning</Text>
          <Text className="font-inter-bold text-3xl text-foreground">
            Today
          </Text>
        </View>

        <View className="flex-row gap-3">
          <StatCard label="Present" value="84%" color="text-present" />
          <StatCard label="Late" value="9%" color="text-late" />
          <StatCard label="Absent" value="7%" color="text-absent" />
        </View>

        <View className="gap-3">
          <Text className="font-inter-semibold text-lg text-foreground">
            Today's classes
          </Text>

          {classes.map((c) => (
            <View
              key={c.id}
              className="flex-row items-center justify-between rounded-2xl border border-border bg-surface p-4"
            >
              <View>
                <Text className="font-inter-semibold text-base text-foreground">
                  {c.name}
                </Text>
                <Text className="font-inter text-sm text-muted">
                  {c.time} · {c.students} students
                </Text>
              </View>
              <Pressable className="rounded-xl bg-accent px-4 py-2">
                <Text className="font-inter-semibold text-accent-foreground">
                  Take
                </Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
