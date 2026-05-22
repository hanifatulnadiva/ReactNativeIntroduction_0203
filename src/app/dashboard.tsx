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
  
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  
});