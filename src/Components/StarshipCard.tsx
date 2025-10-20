import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Starship } from '../Constants';
import { creditsToAED } from '../Utils';
import styles from './styles';

interface Props {
  ship: Starship;
  quantity?: number;
  onAdd?: () => void;
  onRemove?: () => void;
  maxPerItem?: number;
}

const StarshipCard: React.FC<Props> = ({
  ship,
  quantity = 0,
  onAdd,
  onRemove,
  maxPerItem = 5,
}) => {
  const [loadError, setLoadError] = useState(true);
  const [imageToDisplay, setImageToDisplay] = useState(
    'https://picsum.photos/seed/1/200/120',
  );

  const costAED = creditsToAED(ship.cost_in_credits).toFixed(2);

  useEffect(() => {
    const id = Math.random() * 1000;
    const img = `https://picsum.photos/seed/${id}/200/120`;
    setImageToDisplay(img);
  }, []);

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: imageToDisplay }}
        style={styles.image}
        onError={() => setLoadError(true)}
        onLoadStart={() => setLoadError(true)}
        onLoad={() => setLoadError(false)}
      />
      {loadError ? <View style={styles.placeholderWrapper} /> : null}
      <View style={styles.info}>
        <Text style={styles.name}>{ship.name}</Text>
        <Text style={styles.model}>{ship.model}</Text>
        <Text style={styles.cost}>AED {costAED}</Text>
        <View style={styles.controls}>
          <TouchableOpacity
            onPress={onRemove}
            disabled={quantity <= 0}
            style={[styles.btn, quantity <= 0 && styles.disabled]}
          >
            <Text style={styles.btnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{quantity}</Text>
          <TouchableOpacity
            onPress={onAdd}
            disabled={quantity >= maxPerItem}
            style={[styles.btn, quantity >= maxPerItem && styles.disabled]}
          >
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default React.memo(StarshipCard, (prev, next) => {
  return (
    prev.ship.url === next.ship.url &&
    prev.quantity === next.quantity &&
    prev.maxPerItem === next.maxPerItem
  );
});
