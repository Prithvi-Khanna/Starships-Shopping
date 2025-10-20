import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useCart } from '../../Context/index';
import { CartItem, TAX } from '../../Constants';
import { SafeAreaView } from 'react-native-safe-area-context';
import CartItemCard from '../../Components/CartItemCard';
import styles from './styles';

export default function CartScreen() {
  const { itemsInCart: starshipsInCart, subtotalAED, clearCart } = useCart();
  const [payment, setPayment] = useState<'card' | 'bank'>('card');

  const tax = subtotalAED * TAX;
  const total = subtotalAED + tax;

  const placeOrder = () => {
    clearCart();
    Alert.alert(
      'Success',
      `Order placed successfully!\nTotal AED ${total.toFixed(2)}`,
    );
  };

  const renderItem = ({ item, index }: { item: CartItem; index: number }) => {
    return <CartItemCard key={index} item={item} />;
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={styles.safeAreaContainer}
    >
      <View style={styles.mainContainer}>
        <Text style={[styles.title, styles.paymentMethod]}>Your Cart</Text>
        <FlatList
          data={starshipsInCart}
          keyExtractor={(starship, index) => `${starship.ship.url}_${index}`}
          renderItem={renderItem}
          ListEmptyComponent={<Text>No Starships in cart</Text>}
          removeClippedSubviews={true}
          initialNumToRender={6}
          maxToRenderPerBatch={6}
          windowSize={5}
        />

        <View style={styles.paymentContainer}>
          <Text style={styles.paymentMethod}>Payment Method:</Text>
          <View style={styles.methodContainer}>
            <TouchableOpacity
              onPress={() => setPayment('card')}
              style={[styles.pay, payment === 'card' ? styles.active : null]}
            >
              <Text>Card</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setPayment('bank')}
              style={[styles.pay, payment === 'bank' ? styles.active : null]}
            >
              <Text>Bank</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.summary}>
          <Text>Subtotal: AED {subtotalAED.toFixed(2)}</Text>
          <Text>Tax (5%): AED {tax.toFixed(2)}</Text>
          <Text style={styles.paymentMethod}>
            Total: AED {total.toFixed(2)}
          </Text>
          <TouchableOpacity
            disabled={starshipsInCart.length === 0}
            onPress={placeOrder}
            style={[
              styles.placeBtn,
              starshipsInCart.length === 0 ? { backgroundColor: '#ccc' } : null,
            ]}
          >
            <Text style={[styles.paymentMethod, { color: '#fff' }]}>
              Place Order
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
