import React, { useState, useEffect } from 'react';
import { View, FlatList, Modal, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PieceItem from '../components/PieceItem';
import PieceForm from '../components/PieceForm';

const DetailRow = ({ label, value }) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}:</Text>
    <Text style={styles.detailValue}>{value || 'N/A'}</Text>
  </View>
);

export default function HomeScreen() {
  const [pieces, setPieces] = useState([]);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingPiece, setEditingPiece] = useState(null);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const savedData = await AsyncStorage.getItem('@inventory_pieces');
      if (savedData) setPieces(JSON.parse(savedData));
    } catch (e) { Alert.alert("Error", "No se cargaron los datos."); }
  };

  const saveData = async (newData) => {
    try { await AsyncStorage.setItem('@inventory_pieces', JSON.stringify(newData)); } 
    catch (e) { Alert.alert("Error", "No se pudo guardar."); }
  };

  const handleAddOrUpdate = (piece) => {
    let updatedList;
    const now = new Date().toLocaleString('es-ES', { 
      day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' 
    });

    if (editingPiece) {
      // Si editamos, actualizamos los datos y añadimos la fecha de edición
      updatedList = pieces.map(p => 
        p.id === editingPiece.id ? { ...piece, id: p.id, lastEdit: now } : p
      );
    } else {
      // Si es nuevo, no tiene fecha de edición previa
      updatedList = [...pieces, { ...piece, id: Date.now().toString(), lastEdit: null }];
    }

    updatedList.sort((a, b) => new Date(b.date) - new Date(a.date));
    setPieces(updatedList);
    saveData(updatedList);
    setShowForm(false);
    setEditingPiece(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerSpacer} />
        <Text style={styles.headerTitle}>
          {showForm ? (editingPiece ? "Editar Pieza" : "Nuevo Registro") : "Inventario de Activos"}
        </Text>

        {!showForm && (
          <TouchableOpacity style={styles.mainButton} onPress={() => setShowForm(true)}>
            <Text style={styles.buttonText}>+ Registrar Nueva Pieza</Text>
          </TouchableOpacity>
        )}

        {showForm ? (
          <PieceForm 
            onAdd={handleAddOrUpdate} 
            onCancel={() => { setShowForm(false); setEditingPiece(null); }} 
            initialData={editingPiece}
          />
        ) : (
          <FlatList
            data={pieces}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <PieceItem 
                piece={item} 
                onDelete={() => {
                  Alert.alert("Borrar", "¿Eliminar?", [
                    { text: "No" },
                    { text: "Sí", onPress: () => {
                      const f = pieces.filter(p => p.id !== item.id);
                      setPieces(f); saveData(f);
                    }}
                  ]);
                }} 
                onEdit={() => { setEditingPiece(item); setShowForm(true); }}
                onPress={() => setSelectedPiece(item)} 
              />
            )}
          />
        )}

        <Modal visible={!!selectedPiece} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalHeader}>Información Detallada</Text>
              {selectedPiece && (
                <View>
                  <DetailRow label="Tipo" value={selectedPiece.type} />
                  <DetailRow label="Marca" value={selectedPiece.brand} />
                  <DetailRow label="N° Serie" value={selectedPiece.serial} />
                  <View style={styles.highlightBox}>
                    <DetailRow label="Precio Unitario" value={selectedPiece.price} />
                    <DetailRow label="Stock Actual" value={`${selectedPiece.stock} u.`} />
                  </View>
                  <DetailRow label="Fecha" value={selectedPiece.date} />
                  
                  {/* Nueva fila de última edición */}
                  <View style={styles.editInfoBox}>
                    <Text style={styles.editLabel}>Última actualización:</Text>
                    <Text style={styles.editValue}>{selectedPiece.lastEdit || 'Sin ediciones'}</Text>
                  </View>
                </View>
              )}
              <TouchableOpacity style={styles.closeBtn} onPress={() => setSelectedPiece(null)}>
                <Text style={{color: '#FFF', fontWeight: 'bold'}}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { flex: 1, paddingHorizontal: 20 },
  headerSpacer: { height: 45 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1B365D', marginBottom: 20 },
  mainButton: { backgroundColor: '#1B365D', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#FFF', fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 25 },
  modalContent: { backgroundColor: '#FFF', borderRadius: 20, padding: 25, elevation: 5 },
  modalHeader: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#1B365D', textAlign: 'center' },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F4F8' },
  detailLabel: { color: '#718096', fontWeight: '600' },
  detailValue: { color: '#2D3748', fontWeight: 'bold' },
  highlightBox: { backgroundColor: '#EBF4FF', borderRadius: 10, padding: 12, marginVertical: 15 },
  editInfoBox: { marginTop: 15, padding: 10, backgroundColor: '#F7FAFC', borderRadius: 8, alignItems: 'center' },
  editLabel: { fontSize: 11, color: '#A0AEC0', textTransform: 'uppercase' },
  editValue: { fontSize: 12, color: '#4A5568', fontWeight: '600' },
  closeBtn: { backgroundColor: '#1B365D', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 15 }
});