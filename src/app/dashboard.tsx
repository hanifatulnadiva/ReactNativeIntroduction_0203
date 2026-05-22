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
  safe: { 
    flex: 1, 
    backgroundColor: '#f0f4ff' 
  },
  scroll: { paddingBottom: 50 },

  header: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingHorizontal: 22, 
    paddingTop: 16, 
    paddingBottom: 12,
  },
  greet: { 
    fontSize: 13,
    color: '#888', 
    marginBottom: 2 },
  username: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: '#0a0a1a' },
  avatar: {
    width: 44, 
    height: 44, 
    borderRadius: 22,
    backgroundColor: '#007BFF', 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: '#fff' },

  heroCard: {
    backgroundColor: '#007BFF', marginHorizontal: 16, borderRadius: 24,
    padding: 24, overflow: 'hidden', marginBottom: 16,
  },
  heroGlowTop: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)', top: -60, right: -40,
  },
  heroEye: { fontSize: 10, letterSpacing: 3, color: 'rgba(255,255,255,0.6)', marginBottom: 6 },
  heroTitle: { fontSize: 30, fontWeight: '900', color: '#fff', lineHeight: 36, marginBottom: 20 },

  tabs: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: 4 },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  tabActive: { backgroundColor: '#fff' },
  tabText: { fontSize: 12, color: 'rgba(255,255,255,0.75)', fontWeight: '600' },
  tabTextActive: { color: '#007BFF', fontWeight: '800' },

  formCard: {
    backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 20,
    padding: 20, marginBottom: 24,
    shadowColor: '#007BFF', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08, shadowRadius: 16, elevation: 5,
  },
  pickerBox: {
    backgroundColor: '#f8f9ff',
    borderRadius: 12,
    marginTop: 6,
    marginBottom: 12,
    overflow: 'hidden',
  },
  fieldRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  fieldDot: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: '#007BFF', marginRight: 14,
  },
  fieldDotDest: { backgroundColor: '#ff6b35' },
  fieldDivider: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 24, marginVertical: 2 },
  fieldInner: { flex: 1 },
  fieldLabel: { fontSize: 11, color: '#aaa', marginBottom: 2 },
  fieldValue: { fontSize: 15, fontWeight: '700', color: '#0a0a1a' },

  dateRow: { flexDirection: 'row', marginTop: 16, backgroundColor: '#f8f9ff', borderRadius: 12, padding: 14 },
  dateBox: { flex: 1 },
  dateSep: { width: 1, backgroundColor: '#e0e0e0', marginHorizontal: 12 },
  dateValue: { fontSize: 14, fontWeight: '700', color: '#0a0a1a', marginTop: 2 },

  searchBtn: {
    backgroundColor: '#007BFF', borderRadius: 14, paddingVertical: 15,
    alignItems: 'center', marginTop: 16,
  },
  searchBtnText: { color: '#fff', fontSize: 15, fontWeight: '800', letterSpacing: 0.5 },

  section: { paddingLeft: 22, marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#0a0a1a', marginBottom: 14 },
  placeScroll: { paddingRight: 22 },
  placeCard: {
    width: width * 0.62, height: 160, borderRadius: 18,
    overflow: 'hidden', marginRight: 14,
  },
  placeImg: { width: '100%', height: '100%' },
  placeOverlay: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 14, backgroundColor: 'rgba(0,0,0,0.32)',
  },
  placeName: { fontSize: 15, fontWeight: '800', color: '#fff' },
  placeSub: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
});