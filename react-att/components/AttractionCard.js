import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function AttractionCard({ name, region, image, description, contentType, contentValue }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.region}>{region}</Text>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.description}>{description}</Text>

      {contentValue ? (
        <View style={styles.extra}>
          <Text style={styles.extraTitle}>{contentType}</Text>
          <Text style={styles.extraText}>{contentValue}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: 16,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  region: {
    color: '#2d6a4f',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#e9ecef',
  },
  description: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  extra: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  extraTitle: {
    fontWeight: '600',
    color: '#1b4332',
    marginBottom: 4,
  },
  extraText: {
    color: '#333',
  },
});
