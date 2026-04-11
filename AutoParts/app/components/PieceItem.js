import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function PieceItem({ piece, onDelete, onPress, onEdit }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.8}>
      <View style={styles.infoContainer}>
        {/* Nombre o Tipo de Pieza */}
        <Text style={styles.typeText}>{piece.type}</Text>
        
        {/* Fecha de Cambio */}
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>📅 {piece.date}</Text>
        </View>
        
        {/* Marca y Serial en pequeño abajo */}
        <Text style={styles.subText}>{piece.brand} • S/N: {piece.serial}</Text>
      </View>

      <View style={styles.actionRow}>
        {/* Botón Editar */}
        <TouchableOpacity 
          onPress={onEdit} 
          style={styles.editButton}
          activeOpacity={0.6}
        >
          <Text style={styles.editText}>Editar</Text>
        </TouchableOpacity>

        {/* Botón Eliminar (X) */}
        <TouchableOpacity 
          onPress={onDelete} 
          style={styles.deleteButton}
          activeOpacity={0.6}
        >
          <Text style={styles.deleteText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { 
    backgroundColor: '#FFF', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12, 
    flexDirection: 'row', 
    alignItems: 'center', 
    borderLeftWidth: 6, 
    borderLeftColor: '#1B365D', // Azul institucional
    // Sombras para Android y iOS
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoContainer: { 
    flex: 1,
    justifyContent: 'center'
  },
  typeText: { 
    fontSize: 17, 
    fontWeight: '700', 
    color: '#1A202C',
    marginBottom: 4
  },
  dateBadge: {
    backgroundColor: '#F7FAFC',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  dateText: { 
    fontSize: 12, 
    color: '#4A5568',
    fontWeight: '500'
  },
  subText: { 
    fontSize: 12, 
    color: '#718096', 
    fontStyle: 'italic'
  },
  actionRow: { 
    flexDirection: 'column', // Los botones uno sobre otro o alineados
    alignItems: 'flex-end',
    gap: 8
  },
  editButton: { 
    backgroundColor: '#EBF4FF', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 6,
    minWidth: 70,
    alignItems: 'center'
  },
  editText: { 
    color: '#2B6CB0', 
    fontSize: 12, 
    fontWeight: '700' 
  },
  deleteButton: { 
    backgroundColor: '#FFF5F5', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 6,
    minWidth: 70,
    alignItems: 'center'
  },
  deleteText: { 
    color: '#C53030', 
    fontSize: 12, 
    fontWeight: '700' 
  }
});