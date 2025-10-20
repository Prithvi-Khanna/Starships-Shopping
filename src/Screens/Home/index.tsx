import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, Button } from 'react-native';
import { CARD_HEIGHT, CARD_MARGIN, Starship } from '../../Constants';
import { useCart } from '../../Context/index';
import StarshipCard from '../../Components/StarshipCard';
import { fetchStarships } from '../../API/Starships';
import { SafeAreaView } from 'react-native-safe-area-context';
import StickyViewCartFooter from '../../Components/StickyViewCartFooter';
import styles from './styles';

export default function HomeScreen({ navigation }: any) {
  const [starships, setStarShips] = useState<Starship[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingPage, setLoadingPage] = useState(false);
  const [initialLoader, setInitialLoader] = useState(true);
  const { addToCart, setQuantity, itemsInCart } = useCart();
  const [lastPageReached, setLastPageReached] = useState(false);
  const [showApiError, setShowApiError] = useState(false);

  useEffect(() => {
    getStarShips(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function getStarShips(pageNumberToBeFetched: number) {
    if (loadingPage) return;
    try {
      setLoadingPage(true);
      const data = await fetchStarships(pageNumberToBeFetched);

      setStarShips(prev => [...prev, ...data.results]);
      if (data.next) setCurrentPage(pageNumberToBeFetched + 1);
      else setLastPageReached(true);
    } catch (err) {
      // console.log('ERROR-FETCHING-STARSHIPS---', err);
      if (pageNumberToBeFetched === 1) setShowApiError(true);
    } finally {
      setInitialLoader(false);
      setLoadingPage(false);
    }
  }

  const renderItem = ({ item: currentStarShip }: { item: Starship }) => {
    const found = itemsInCart.find(
      starshipFound => starshipFound.ship.url === currentStarShip.url,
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

  const handleOnEndReached = () => {
    if (!lastPageReached) {
      getStarShips(currentPage);
    }
  };

  const handleRetry = () => {
    setShowApiError(false);
    setInitialLoader(true);
    getStarShips(currentPage);
  };

  const handleAdd = useCallback(
    (ship: Starship) => addToCart(ship),
    [addToCart],
  );

  const handleRemove = useCallback(
    (ship: Starship, qty: number) => setQuantity(ship.url, qty - 1),
    [setQuantity],
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: CARD_HEIGHT + CARD_MARGIN,
      offset: (CARD_HEIGHT + CARD_MARGIN) * index,
      index,
    }),
    [],
  );

  if (initialLoader)
    return (
      <View style={styles.centerContent}>
        <ActivityIndicator size="large" color="#ff9100ff" />
      </View>
    );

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
      style={styles.safeAreaContainer}
    >
      <View style={styles.flex1}>
        <FlatList
          data={starships}
          keyExtractor={(starship, index) => `${starship.url}_${index}`}
          renderItem={renderItem}
          onEndReached={handleOnEndReached}
          onEndReachedThreshold={0.4}
          ListFooterComponent={
            loadingPage ? (
              <ActivityIndicator style={styles.loadingActivity} />
            ) : null
          }
          initialNumToRender={8}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          getItemLayout={getItemLayout}
        />
        <StickyViewCartFooter navigation={navigation} />
      </View>
    </SafeAreaView>
  );
}
