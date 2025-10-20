import { Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../Context';
import styles from './styles';

const StickyViewCartFooter = ({ navigation }: any) => {
  const { totalQuantity } = useCart();

  return (
    <View style={styles.footer}>
      <Text>Items In Cart: {totalQuantity}</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
        <Text style={styles.link}>View Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

export default StickyViewCartFooter;
