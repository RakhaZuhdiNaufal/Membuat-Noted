import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/context/auth";

const HOLIDAYS: { [key: string]: string } = {
  "2026-01-01": "Tahun Baru Masehi",
  "2026-01-16": "Isra Mikraj Nabi Muhammad SAW",
  "2026-02-17": "Tahun Baru Imlek 2577 Kongzili",
  "2026-03-19": "Hari Suci Nyepi (Tahun Baru Saka 1948)",
  "2026-03-20": "Idul Fitri 1447 H (Hari Pertama)",
  "2026-03-21": "Idul Fitri 1447 H (Hari Kedua)",
  "2026-04-03": "Wafat Jesus Kristus",
  "2026-04-05": "Kebangkitan Yesus Kristus (Paskah)",
  "2026-05-01": "Hari Buruh Internasional",
  "2026-05-13": "Kenaikan Isa Almasih",
  "2026-05-27": "Hari Raya Idul Adha 1447 H",
  "2026-05-31": "Hari Raya Waisak 2570 BE",
  "2026-06-16": "Tahun Baru Islam 1448 H",
  "2026-08-17": "Hari Kemerdekaan Republik Indonesia",
  "2026-08-24": "Maulid Nabi Muhammad SAW",
  "2026-12-25": "Hari Raya Natal",
};

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export default function CalendarScreen({
  onLogout,
}: {
  onLogout?: () => void;
}) {
  const { signOut } = useAuth();
  const today = new Date();

  const handleLogout = async () => {
    if (onLogout) {
      onLogout();
    } else {
      await signOut();
    }
  };

  const currentYear = today.getFullYear();

  const [activeMonth, setActiveMonth] = useState<number>(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<number | null>(
    today.getDate(),
  );

  const currentMonthName = MONTH_NAMES[activeMonth];

  const getHolidayInfo = (month: number, day: number) => {
    const monthStr = String(month + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    const dateKey = `${currentYear}-${monthStr}-${dayStr}`;
    return HOLIDAYS[dateKey];
  };

  const [selectedHolidayInfo, setSelectedHolidayInfo] = useState<string>(() => {
    const initialHoliday = getHolidayInfo(today.getMonth(), today.getDate());
    return initialHoliday || "Tidak ada jadwal hari libur pada tanggal ini.";
  });

  const daysInMonth = new Date(currentYear, activeMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, activeMonth, 1).getDay();

  const calendarDays = [];
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push(d);
  }

  const handlePrevMonth = () => {
    if (activeMonth > 0) {
      const newMonth = activeMonth - 1;
      setActiveMonth(newMonth);
      setSelectedDate(1);
      const holiday = getHolidayInfo(newMonth, 1);
      setSelectedHolidayInfo(
        holiday || "Tidak ada jadwal hari libur pada tanggal ini.",
      );
    }
  };

  const handleNextMonth = () => {
    if (activeMonth < 11) {
      const newMonth = activeMonth + 1;
      setActiveMonth(newMonth);
      setSelectedDate(1);
      const holiday = getHolidayInfo(newMonth, 1);
      setSelectedHolidayInfo(
        holiday || "Tidak ada jadwal hari libur pada tanggal ini.",
      );
    }
  };

  const handleDayPress = (day: number) => {
    setSelectedDate(day);
    const holiday = getHolidayInfo(activeMonth, day);
    if (holiday) {
      setSelectedHolidayInfo(holiday);
    } else {
      setSelectedHolidayInfo("Tidak ada jadwal hari libur pada tanggal ini.");
    }
  };

  const formattedSelectedDate = `${selectedDate || 1} ${currentMonthName} ${currentYear}`;
  const monthStr = String(activeMonth + 1).padStart(2, "0");
  const dayStr = String(selectedDate || 1).padStart(2, "0");
  const isSelectedHoliday = !!HOLIDAYS[`${currentYear}-${monthStr}-${dayStr}`];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F6F3" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>KALENDER</Text>
          <Text style={styles.headerSubtitle}>
            {currentMonthName.toUpperCase()} {currentYear}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Ionicons name="log-out-outline" size={20} color="#C07A7A" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeaderRow}>
            <TouchableOpacity
              onPress={handlePrevMonth}
              disabled={activeMonth === 0}
              style={[
                styles.navButton,
                activeMonth === 0 && styles.navButtonDisabled,
              ]}
            >
              <Ionicons
                name="chevron-back"
                size={18}
                color={activeMonth === 0 ? "#C2CBC0" : "#677E61"}
              />
            </TouchableOpacity>

            <Text style={styles.calendarMonthTitle}>
              {currentMonthName} {currentYear}
            </Text>

            <TouchableOpacity
              onPress={handleNextMonth}
              disabled={activeMonth === 11}
              style={[
                styles.navButton,
                activeMonth === 11 && styles.navButtonDisabled,
              ]}
            >
              <Ionicons
                name="chevron-forward"
                size={18}
                color={activeMonth === 11 ? "#C2CBC0" : "#677E61"}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.weekDaysRow}>
            {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map(
              (d, index) => (
                <Text key={index} style={styles.weekDayText}>
                  {d}
                </Text>
              ),
            )}
          </View>

          <View style={styles.daysGrid}>
            {calendarDays.map((day, index) => {
              if (day === null) {
                return (
                  <View key={`empty-${index}`} style={styles.dayBoxEmpty} />
                );
              }

              const mStr = String(activeMonth + 1).padStart(2, "0");
              const dStr = String(day).padStart(2, "0");
              const dateKey = `${currentYear}-${mStr}-${dStr}`;
              const isHoliday = !!HOLIDAYS[dateKey];
              const isToday =
                day === today.getDate() &&
                activeMonth === today.getMonth() &&
                currentYear === today.getFullYear();
              const isSelected = day === selectedDate;

              return (
                <TouchableOpacity
                  key={`day-${day}`}
                  style={[
                    styles.dayBox,
                    isToday && styles.todayBox,
                    isHoliday && styles.holidayBoxCircle,
                    isSelected && styles.selectedBox,
                  ]}
                  onPress={() => handleDayPress(day)}
                >
                  <Text
                    style={[
                      styles.dayText,
                      isToday && styles.todayText,
                      isHoliday && styles.holidayText,
                      isSelected && styles.selectedText,
                    ]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.infoCardContainer}>
            <View style={styles.infoCardHeader}>
              <View style={styles.infoDateWrapper}>
                <Ionicons name="calendar" size={14} color="#677E61" />
                <Text style={styles.infoDateText}>{formattedSelectedDate}</Text>
              </View>
              {isSelectedHoliday && (
                <View style={styles.badgeContainer}>
                  <Text style={styles.badgeText}>HARI LIBUR</Text>
                </View>
              )}
            </View>
            <Text style={styles.infoContentText}>{selectedHolidayInfo}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F3",
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8E0",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#677E61",
    letterSpacing: 2,
  },
  headerSubtitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#93A68F",
    marginTop: 2,
    letterSpacing: 1.5,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FDF4F4",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EAD2D2",
  },
  content: {
    padding: 20,
  },
  calendarCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EAEFE8",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  calendarHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  navButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0F5EE",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8E0",
  },
  navButtonDisabled: {
    backgroundColor: "#F9FBF8",
    borderColor: "#EFEFEF",
  },
  calendarMonthTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2C3E2D",
    textTransform: "capitalize",
    letterSpacing: 0.5,
  },
  weekDaysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    marginBottom: 10,
  },
  weekDayText: {
    width: 36,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    color: "#8C9E88",
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  dayBoxEmpty: {
    width: 36,
    height: 36,
    marginVertical: 3,
  },
  dayBox: {
    width: 36,
    height: 36,
    marginVertical: 3,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 18,
  },
  todayBox: {
    backgroundColor: "#EAF2E8",
  },
  holidayBoxCircle: {
    borderWidth: 1.5,
    borderColor: "#73976A",
    backgroundColor: "#F0F5EE",
  },
  selectedBox: {
    backgroundColor: "#677E61",
  },
  dayText: {
    fontSize: 13,
    color: "#333333",
  },
  todayText: {
    fontWeight: "700",
    color: "#677E61",
  },
  holidayText: {
    fontWeight: "700",
    color: "#73976A",
  },
  selectedText: {
    fontWeight: "700",
    color: "#FFFFFF",
  },
  infoCardContainer: {
    marginTop: 20,
    backgroundColor: "#F9FBF8",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8E0",
  },
  infoCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  infoDateWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoDateText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#677E61",
  },
  badgeContainer: {
    backgroundColor: "#E3ECE1",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#546A4F",
    letterSpacing: 0.5,
  },
  infoContentText: {
    fontSize: 13,
    color: "#4A5E48",
    lineHeight: 18,
  },
});
