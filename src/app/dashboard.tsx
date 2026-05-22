import React, { useState } from 'react';
import {View,Text,ScrollView,TouchableOpacity,StyleSheet,Dimensions,Image,} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import BottomBar from '../component/navbar';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width } = Dimensions.get('window');
type TabKey = 'home' | 'explore' | 'form' | 'profile';

export default function DashboardV1() {
  const { username } = useLocalSearchParams<{ username: string }>();
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [tripType, setTripType] = useState<'round' | 'oneway' | 'multi'>('round');

  const tripTabs = [
    { key: 'round', label: 'Round Trip' },
    { key: 'oneway', label: 'One Way' },
    { key: 'multi', label: 'Multi City' },
  ] as const;
  const [fromCity, setFromCity] = useState('NYC');
    const [toCity, setToCity] = useState('LDN');
  
    const [departureDate, setDepartureDate] = useState(new Date());
    const [returnDate, setReturnDate] = useState(new Date());
  
    const [showDeparture, setShowDeparture] = useState(false);
    const [showReturn, setShowReturn] = useState(false);
  
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greet}>Selamat Datang</Text>
            <Text style={styles.username}>{username ?? 'Traveler'}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{username?.charAt(0).toUpperCase() ?? 'T'}</Text>
          </View>
        </View>
        <View style={styles.heroCard}>
          <View style={styles.heroGlowTop} />
          <Text style={styles.heroEye}>WHERE TO?</Text>
          <Text style={styles.heroTitle}>Book your{'\n'}next Flight</Text>

          <View style={styles.tabs}>
            {tripTabs.map(t => (
              <TouchableOpacity
                key={t.key}
                style={[styles.tab, tripType === t.key && styles.tabActive]}
                onPress={() => setTripType(t.key)}
              >
                <Text style={[styles.tabText, tripType === t.key && styles.tabTextActive]}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.fieldLabel}>From (Location) </Text>
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={fromCity}
              onValueChange={(itemValue) => setFromCity(itemValue)}
            >
              <Picker.Item label="New York (NYC)" value="NYC" />
              <Picker.Item label="Jakarta (CGK)" value="CGK" />
              <Picker.Item label="Tokyo (HND)" value="HND" />
              <Picker.Item label="Paris (CDG)" value="CDG" />
            </Picker>
          </View>
  
          <View style={styles.fieldDivider} />
  
          <Text style={styles.fieldLabel}>To (Destinasi)</Text>
  
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={toCity}
              onValueChange={(itemValue) => setToCity(itemValue)}
            >
              <Picker.Item label="London (LDN)" value="LDN" />
              <Picker.Item label="Swiss (ZRH)" value="ZRH" />
              <Picker.Item label="Dubai (DXB)" value="DXB" />
              <Picker.Item label="Singapore (SIN)" value="SIN" />
            </Picker>
          </View>
          <View style={styles.dateRow}>

          <TouchableOpacity
            style={styles.dateBox}
            onPress={() => setShowDeparture(true)}>
            <Text style={styles.fieldLabel}>Departure</Text>

            <Text style={styles.dateValue}>
              {departureDate.toDateString()}
            </Text>
          </TouchableOpacity>

            <View style={styles.dateSep} />

            <TouchableOpacity
              style={styles.dateBox}
              onPress={() => setShowReturn(true)}
            >
              <Text style={styles.fieldLabel}>Return</Text>

              <Text style={styles.dateValue}>
                {returnDate.toDateString()}
              </Text>
            </TouchableOpacity>

          </View>

          {showDeparture && (
            <DateTimePicker
              value={departureDate}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                setShowDeparture(false);

                if (selectedDate) {
                  setDepartureDate(selectedDate);
                }
              }}/>
          )}

          {showReturn && (
            <DateTimePicker
              value={returnDate}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                setShowReturn(false);
                if (selectedDate) {
                  setReturnDate(selectedDate);
                }
              }}
            />
          )}
          <TouchableOpacity style={styles.searchBtn}>
            <Text style={styles.searchBtnText}>Search Flights</Text>
          </TouchableOpacity>

        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Places</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.placeScroll}>
            {[
              { name: 'London', sub: 'United Kingdom', uri: 'https://i.pinimg.com/736x/d9/73/ae/d973aeb85c4573f72d1a14c1fd793321.jpg' },
              { name: 'Paris', sub: 'France', uri: 'https://i1-c.pinimg.com/736x/29/aa/0e/29aa0ef76f88b78fd789a128abd87a83.jpg' },
              {name: 'Swiss', sub:'Switzerland', uri:'https://i.pinimg.com/736x/49/7f/76/497f7620c9ee7337cf2c47fa1e6a1080.jpg'},
            ].map((p, i) => (
              <View key={i} style={styles.placeCard}>
                <Image source={{ uri: p.uri }} style={styles.placeImg} resizeMode="cover" />
                <View style={styles.placeOverlay}>
                  <Text style={styles.placeName}>{p.name}</Text>
                  <Text style={styles.placeSub}>{p.sub}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
        <View style={{ height: 16 }} />
      </ScrollView>
        <BottomBar activeTab={activeTab} onTabPress={setActiveTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  
});