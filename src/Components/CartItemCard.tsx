import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CartItem } from '../Constants';
// import { creditsToAED } from '../Utils';
import { useCart } from '../Context';
import styles from './styles';

interface CartItemCardProps {
  item: CartItem;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item }) => {
  const { setQuantity, removeFromCart } = useCart();

  const handleQuantity = (positive: boolean) => {
    if (positive) {
      setQuantity(item.ship.id, item.quantity + 1);
    } else {
      if (item.quantity === 1) removeFromCart(item.ship.id);
      else setQuantity(item.ship.id, item.quantity - 1);
    }
  };
  return (
    <View style={styles.item}>
      <View style={styles.flex}>
        <Text style={styles.nameInCart}>{item.ship.title}</Text>
        <Text>AED {(item.ship.price ?? 0).toFixed(2)}</Text>
        <Text>Qty: {item.quantity}</Text>
      </View>
      <View>
        <TouchableOpacity
          onPress={() => handleQuantity(true)}
          style={styles.buttonCart}
        >
          <Text>+</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleQuantity(false)}
          style={styles.buttonCart}
        >
          <Text>-</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => removeFromCart(item.ship.id)}>
          <Text style={styles.removeButton}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default React.memo(CartItemCard);
