import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  TextInput,
  FlatList,
  ActivityIndicator,
  Text,
  Button,
} from 'react-native';
import { searchStarships } from '../../API/Starships';
import { Starship, StarshipSearchCache, CARD_HEIGHT, CARD_MARGIN } from '../../Constants';
import { useCart } from '../../Context/index';
import StarshipCard from '../../Components/StarshipCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import StickyViewCartFooter from '../../Components/StickyViewCartFooter';
import styles from './styles';

export default function SearchScreen({ navigation }: any) {
  const [query, setQuery] = useState('');
  const [starShipResults, setStarShipResults] = useState<Starship[]>([]);
  const [loading, setLoading] = useState(false);
  const { addToCart, setQuantity, itemsInCart, removeFromCart } = useCart();
  const [showApiError, setShowApiError] = useState(false);
  const [searchedStarShips, setSearchedStarShips] =
    useState<StarshipSearchCache>({});

  const debouncedSearch = async (queryToBeSearched: string) => {
    if (!queryToBeSearched) return setStarShipResults([]);
    try {
      if (searchedStarShips[queryToBeSearched]) {
        return setStarShipResults(searchedStarShips[queryToBeSearched]);
      }
      setLoading(true);
      const res = await searchStarships(queryToBeSearched);
      setSearchedStarShips(prev => {
        return { ...prev, [queryToBeSearched]: res.results };
      });
      setStarShipResults(res.results);
    } catch (error) {
      setShowApiError(true);
      setStarShipResults([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let timer = 0;
    timer = setTimeout(async () => {
      debouncedSearch(query);
    }, 400);
    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  const renderItem = ({ item: currentStarShip }: { item: Starship }) => {
    const found = itemsInCart.find(
      starshipFound => starshipFound.ship.id === currentStarShip.id,
    );
    const existingQty = found?.quantity ?? 0;
    return (
      <StarshipCard
        ship={currentStarShip}
        quantity={existingQty}
        onAdd={() => handleAdd(currentStarShip)}
        onRemove={() => handleRemove(currentStarShip, existingQty)}
      />
    );
  };

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: CARD_HEIGHT + CARD_MARGIN,
      offset: (CARD_HEIGHT + CARD_MARGIN) * index,
      index,
    }),
    [],
  );

  const handleAdd = useCallback(
    (ship: Starship) => addToCart(ship),
    [addToCart],
  );

  const handleRemove = useCallback(
    (ship: Starship, qty: number) => {
      if (qty <= 1) {
        removeFromCart(ship.id);
      } else {
        setQuantity(ship.id, qty - 1);
      }
    },
    [setQuantity, removeFromCart],
  );

  const handleRetry = () => {
    setShowApiError(false);
    debouncedSearch(query);
  };

  if (showApiError)
    return (
      <View style={styles.centerContent}>
        <Text style={styles.errorText}>
          Failed to load starships. Please try again later.
        </Text>
        <Button title="Retry" onPress={handleRetry} />
      </View>
    );

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.flex1, { backgroundColor: '#fff' }]}
    >
      <View style={styles.flex1}>
        <TextInput
          placeholder="Search Starships..."
          value={query}
          onChangeText={setQuery}
          style={styles.input}
        />
        {loading && <ActivityIndicator style={styles.loadingActivity} />}
        {!loading && starShipResults.length === 0 && query.length > 0 && (
          <Text style={styles.no}>No Results</Text>
        )}
        <FlatList
          data={starShipResults}
          extraData={itemsInCart}
          keyExtractor={(starship, index) => `${starship.id}_${index}`}
          renderItem={renderItem}
          getItemLayout={getItemLayout}
          initialNumToRender={8}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
        />
        <StickyViewCartFooter navigation={navigation} />
      </View>
    </SafeAreaView>
  );
}
