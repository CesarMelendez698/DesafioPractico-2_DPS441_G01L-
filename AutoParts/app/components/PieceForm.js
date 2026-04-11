import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function PieceForm({ onAdd, onCancel, initialData }) {
  const [form, setForm] = useState({ 
    type: '', brand: '', serial: '', price: '$', stock: '', date: new Date() 
  });
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({ ...initialData, date: new Date(initialData.date) });
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (!form.type || !form.brand || !form.serial || form.price === '$' || !form.stock) {
      Alert.alert("Campos Incompletos", "Por favor llena toda la información técnica.");
      return;
    }
    onAdd({ ...form, date: form.date.toISOString().split('T')[0] });
  };

  const handlePriceChange = (text) => {
    let numeric = text.replace(/[^0-9.]/g, '');
    if ((numeric.match(/\./g) || []).length <= 1) {
      setForm({ ...form, price: `$${numeric}` });
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Tipo de Pieza</Text>
      <TextInput 
        style={styles.input} 
        value={form.type} 
        onChangeText={(t) => setForm({...form, type: t.replace(/[^a-zA-Z ]/g, '')})} 
        placeholder="Ej: Amortiguador" 
      />
      
      <Text style={styles.label}>Marca / Proveedor</Text>
      <TextInput 
        style={styles.input} 
        value={form.brand} 
        onChangeText={(t) => setForm({...form, brand: t.replace(/[^a-zA-Z ]/g, '')})} 
        placeholder="Ej: Bosch" 
      />

      <Text style={styles.label}>Número de Serie</Text>
      <TextInput 
        style={styles.input} 
        value={form.serial} 
        onChangeText={(t) => setForm({...form, serial: t.replace(/[^0-9]/g, '')})} 
        keyboardType="numeric" 
        placeholder="Solo dígitos numéricos" 
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View style={{ width: '48%' }}>
          <Text style={styles.label}>Precio</Text>
          <TextInput 
            style={styles.input} 
            value={form.price} 
            keyboardType="decimal-pad" 
            onChangeText={handlePriceChange} 
          />
        </View>
        <View style={{ width: '48%' }}>
          <Text style={styles.label}>Stock</Text>
          <TextInput 
            style={styles.input} 
            value={form.stock} 
            keyboardType="numeric" 
            onChangeText={(t) => setForm({...form, stock: t.replace(/[^0-9]/g, '')})} 
            placeholder="0" 
          />
        </View>
      </View>

      <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDatePicker(true)}>
        <Text style={{color: '#4A5568'}}>Fecha: {form.date.toLocaleDateString()}</Text>
        <Text>📅</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker 
          value={form.date} 
          mode="date" 
          display="calendar" 
          onChange={(e, d) => { setShowDatePicker(false); if(d) setForm({...form, date: d}); }} 
        />
      )}

      <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit}>
        <Text style={styles.saveText}>{initialData ? "Actualizar" : "Guardar Registro"}</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={onCancel} style={styles.cancelBtn}>
        <Text style={{ color: '#718096', fontWeight: '600' }}>Cancelar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFF', padding: 20, borderRadius: 15, elevation: 4, marginTop: 5 },
  label: { fontSize: 12, fontWeight: 'bold', color: '#4A5568', marginBottom: 5 },
  input: { backgroundColor: '#F7FAFC', borderWidth: 1, borderColor: '#E2E8F0', padding: 10, borderRadius: 8, marginBottom: 12, color: '#2D3748' },
  dateBtn: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, marginBottom: 15, alignItems: 'center' },
  saveBtn: { backgroundColor: '#1B365D', padding: 15, borderRadius: 10, alignItems: 'center' },
  saveText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  cancelBtn: { marginTop: 12, alignItems: 'center' }
});