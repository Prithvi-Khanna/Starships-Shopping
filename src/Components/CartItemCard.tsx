import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CartItem } from '../Constants';
import { creditsToAED } from '../Utils';
import { useCart } from '../Context';
import styles from './styles';

interface CartItemCardProps {
  item: CartItem;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item }) => {
  const { setQuantity, removeFromCart } = useCart();

  const handleQuantity = (positive: boolean) => {
    if (positive) {
      setQuantity(item.ship.url, item.quantity + 1);
    } else {
      if (item.quantity === 1) removeFromCart(item.ship.url);
      else setQuantity(item.ship.url, item.quantity - 1);
    }
  };
  return (
    <View style={styles.item}>
      <View style={styles.flex}>
        <Text style={styles.nameInCart}>{item.ship.name}</Text>
        <Text>AED {creditsToAED(item.ship.cost_in_credits).toFixed(2)}</Text>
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
        <TouchableOpacity onPress={() => removeFromCart(item.ship.url)}>
          <Text style={styles.removeButton}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default React.memo(CartItemCard);
