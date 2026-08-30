import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
}

export default function DashboardScreen() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = String(currentTime.getHours()).padStart(2, "0");
  const minutes = String(currentTime.getMinutes()).padStart(2, "0");
  const seconds = String(currentTime.getSeconds()).padStart(2, "0");
  const timeString = `${hours}.${minutes}.${seconds}`;

  const currentDateNum = currentTime.getDate();
  const currentMonthName = currentTime.toLocaleString("id-ID", {
    month: "long",
  });
  const currentYear = currentTime.getFullYear();
  const fullDateString = `${currentDateNum} ${currentMonthName.toLowerCase()} ${currentYear}`;

  const handleOpenAddModal = () => {
    setIsEditing(false);
    setTitle("");
    setContent("");
    setModalVisible(true);
  };

  const handleOpenEditModal = (item: Note) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setTitle(item.title);
    setContent(item.content);
    setModalVisible(true);
  };

  const handleSaveNote = () => {
    if (!title.trim() || !content.trim()) return;

    const formattedDate = `${fullDateString} (${timeString})`;

    if (isEditing && currentId) {
      setNotes(
        notes.map((note) =>
          note.id === currentId
            ? { ...note, title, content, date: formattedDate }
            : note,
        ),
      );
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title,
        content,
        date: formattedDate,
      };
      setNotes([newNote, ...notes]);
    }

    setModalVisible(false);
    setTitle("");
    setContent("");
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F6F3" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>NOTAS</Text>
      </View>

      <View style={styles.clockCard}>
        <Text style={styles.clockText}>{timeString}</Text>
        <View style={styles.dividerVertical} />
        <Text style={styles.dateText}>{fullDateString}</Text>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <View style={styles.noteContentContainer}>
              <Text style={styles.noteTitle}>{item.title}</Text>
              <Text style={styles.noteBody} numberOfLines={2}>
                {item.content}
              </Text>
              <Text style={styles.noteDate}>{item.date}</Text>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity
                onPress={() => handleOpenEditModal(item)}
                style={styles.iconButton}
              >
                <Ionicons name="pencil-outline" size={18} color="#677E61" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleDeleteNote(item.id)}
                style={styles.iconButton}
              >
                <Ionicons name="trash-outline" size={18} color="#D9534F" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="journal-outline" size={54} color="#A3B19B" />
            <Text style={styles.emptyText}>Belum ada catatan tersimpan.</Text>
            <Text style={styles.emptySubText}>
              Ketuk tombol (+) di kanan bawah untuk mencatat.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={handleOpenAddModal}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>
              {isEditing ? "Edit Catatan" : "Tambah Catatan Baru"}
            </Text>

            <TextInput
              style={styles.inputTitle}
              placeholder="Judul catatan..."
              placeholderTextColor="#A0A0A0"
              value={title}
              onChangeText={setTitle}
            />

            <TextInput
              style={styles.inputContent}
              placeholder="Tulis isi catatan di sini..."
              placeholderTextColor="#A0A0A0"
              value={content}
              onChangeText={setContent}
              multiline
              textAlignVertical="top"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleSaveNote}
              >
                <Text style={styles.saveButtonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingVertical: 18,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8E0",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#677E61",
    letterSpacing: 3,
  },
  clockCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#EAEFE8",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  clockText: {
    fontSize: 16,
    fontWeight: "400",
    color: "#2C3E2D",
    letterSpacing: 0.5,
  },
  dividerVertical: {
    width: 1,
    height: 16,
    backgroundColor: "#D8E2D4",
    marginHorizontal: 12,
  },
  dateText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#73976A",
    textTransform: "lowercase",
    letterSpacing: 0.3,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 90,
    flexGrow: 1,
  },
  noteCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#EAEFE8",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  noteContentContainer: {
    flex: 1,
    paddingRight: 10,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C3E2D",
    marginBottom: 6,
  },
  noteBody: {
    fontSize: 13,
    color: "#666666",
    lineHeight: 18,
    marginBottom: 8,
  },
  noteDate: {
    fontSize: 11,
    color: "#999999",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    padding: 8,
    backgroundColor: "#F4F6F3",
    borderRadius: 10,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
  },
  emptyText: {
    color: "#677E61",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 12,
  },
  emptySubText: {
    color: "#999999",
    fontSize: 12,
    marginTop: 4,
  },
  floatingButton: {
    position: "absolute",
    bottom: 24,
    right: 24,
    backgroundColor: "#73976A",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#73976A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  modalView: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E2D",
    marginBottom: 20,
    textAlign: "center",
  },
  inputTitle: {
    backgroundColor: "#F7F8F7",
    borderWidth: 1,
    borderColor: "#E2E8E0",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1A1A1A",
    marginBottom: 12,
  },
  inputContent: {
    backgroundColor: "#F7F8F7",
    borderWidth: 1,
    borderColor: "#E2E8E0",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: "#1A1A1A",
    height: 120,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#EFEFEF",
  },
  cancelButtonText: {
    color: "#666666",
    fontWeight: "bold",
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: "#73976A",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});
