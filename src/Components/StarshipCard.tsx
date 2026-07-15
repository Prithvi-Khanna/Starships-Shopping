import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Starship } from '../Constants';
// import { creditsToAED } from '../Utils';
import styles from './styles';
import { useCart } from '../Context';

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
  const { removeFromCart } = useCart();
  const [loadError, setLoadError] = useState(true);

  // Prefer product image; fallback to a deterministic seeded image using id
  const imageUri = ship.images && ship.images.length > 0
    ? ship.images[0]
    : `https://picsum.photos/seed/${ship.id}/200/120`;

  // const costAED = creditsToAED(ship.cost_in_credits).toFixed(2);
  const costAED = (ship.price ?? 0).toFixed(2);

  const handleOnRemove = () => {
    if (quantity === 1) removeFromCart(ship.id);
    else onRemove?.();
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
        onError={() => setLoadError(true)}
        onLoadStart={() => setLoadError(true)}
        onLoad={() => setLoadError(false)}
      />
      {loadError ? <View style={styles.placeholderWrapper} /> : null}
      <View style={styles.info}>
        <Text style={styles.name}>{ship.title}</Text>
        <Text style={styles.model}>{ship.brand}</Text>
        <Text style={styles.cost}>AED {costAED}</Text>
        <View style={styles.controls}>
          <TouchableOpacity
            onPress={handleOnRemove}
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
    prev.ship.id === next.ship.id &&
    prev.quantity === next.quantity &&
    prev.maxPerItem === next.maxPerItem
  );
});
