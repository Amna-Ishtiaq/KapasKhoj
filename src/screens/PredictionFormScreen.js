import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Formik } from 'formik';
import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Card, Text, useTheme } from 'react-native-paper';
import { InputField } from '../components/InputField';
import { IRRIGATION_LEVELS, LOCATIONS, SNP_ALLELES, SNP_MARKERS, SOIL_TEXTURES, VARIETIES } from '../constants/data';
import { useHistory } from '../hooks/useHistory';
import { predictYield } from '../utils/mockPredictionAPI';
import { predictionValidationSchema } from '../utils/validationSchemas';

const FormSection = ({ title, icon, children }) => {
  const theme = useTheme();
  return (
    <Card style={styles.sectionCard} elevation={1}>
      <View style={styles.sectionHeader}>
        <MaterialCommunityIcons name={icon} size={24} color={theme.colors.primary} />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <Card.Content>
        {children}
      </Card.Content>
    </Card>
  );
};

const DropdownSelector = ({ label, options, value, onChange, error, theme }) => (
  <View style={styles.dropdownContainer}>
    <Text style={styles.dropdownLabel}>{label}</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dropdownScroll}>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt.value}
          style={[
            styles.chip,
            value === opt.value && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }
          ]}
          onPress={() => onChange(opt.value)}
        >
          <Text style={[styles.chipText, value === opt.value && { color: '#fff' }]}>{opt.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
    {error && <Text style={styles.errorText}>{error}</Text>}
  </View>
);

const PredictionFormScreen = ({ navigation }) => {
  const theme = useTheme();
  const { addPrediction } = useHistory();
  const [loading, setLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const initialValues = {
    location: '', variety: '',
    minTemp: '', maxTemp: '', meanTemp: '', gdd: '', rainfall: '',
    soilTexture: '', pawc: '', ph: '', ec: '', organicCarbon: '', no3n: '',
    irrigation: '',
    ndviValues: Array(8).fill(''),
    snpMarkers: Array(8).fill(''),
  };

  const handlePredict = async (values) => {
    setLoading(true);
    try {
      const result = await predictYield(values);
      if (result.success) {
        const predictionRecord = {
          id: Date.now().toString(),
          ...result,
          ...values,
        };
        await addPrediction(predictionRecord);
        navigation.navigate('Result', { result: predictionRecord });
      }
    } catch (error) {
      Alert.alert('Error', 'Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Running Ensemble ML Model...</Text>
        <Text style={styles.loadingSub}>Analyzing 54 features</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Formik
        initialValues={initialValues}
        validationSchema={predictionValidationSchema}
        onSubmit={handlePredict}
      >
        {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => (
          <View style={styles.formContainer}>

            {/* SECTION A: Location & Variety */}
            <FormSection title="Location & Variety" icon="map-marker">
              <DropdownSelector 
                label="Site Location" options={LOCATIONS} theme={theme}
                value={values.location} onChange={(val) => setFieldValue('location', val)}
                error={touched.location && errors.location}
              />
              <DropdownSelector 
                label="Cotton Variety" options={VARIETIES} theme={theme}
                value={values.variety} onChange={(val) => setFieldValue('variety', val)}
                error={touched.variety && errors.variety}
              />
            </FormSection>

            {/* SECTION B: Weather Parameters */}
            <FormSection title="Weather Parameters" icon="weather-partly-cloudy">
              <View style={styles.row}>
                <View style={styles.halfWidth}>
                  <InputField label="Min Temp (°C)" keyboardType="numeric"
                    onChangeText={handleChange('minTemp')} onBlur={handleBlur('minTemp')}
                    value={values.minTemp} error={errors.minTemp} touched={touched.minTemp} />
                </View>
                <View style={styles.halfWidth}>
                  <InputField label="Max Temp (°C)" keyboardType="numeric"
                    onChangeText={handleChange('maxTemp')} onBlur={handleBlur('maxTemp')}
                    value={values.maxTemp} error={errors.maxTemp} touched={touched.maxTemp} />
                </View>
              </View>
              <InputField label="Mean Temp (°C)" keyboardType="numeric"
                onChangeText={handleChange('meanTemp')} onBlur={handleBlur('meanTemp')}
                value={values.meanTemp} />
              <InputField label="GDD" keyboardType="numeric" placeholder="Growing Degree Days"
                onChangeText={handleChange('gdd')} onBlur={handleBlur('gdd')}
                value={values.gdd} />
              <InputField label="Rainfall (mm)" keyboardType="numeric"
                onChangeText={handleChange('rainfall')} onBlur={handleBlur('rainfall')}
                value={values.rainfall} error={errors.rainfall} touched={touched.rainfall} />
            </FormSection>

            {/* SECTION C: Soil Properties */}
            <FormSection title="Soil Properties" icon="sprout-outline">
              <DropdownSelector 
                label="Soil Texture" options={SOIL_TEXTURES} theme={theme}
                value={values.soilTexture} onChange={(val) => setFieldValue('soilTexture', val)}
                error={touched.soilTexture && errors.soilTexture}
              />
              <InputField label="PAWC (mm)" keyboardType="numeric" placeholder="Plant Available Water Content"
                onChangeText={handleChange('pawc')} onBlur={handleBlur('pawc')}
                value={values.pawc} error={errors.pawc} touched={touched.pawc} />
              <View style={styles.row}>
                <View style={styles.halfWidth}>
                  <InputField label="pH" keyboardType="numeric"
                    onChangeText={handleChange('ph')} onBlur={handleBlur('ph')}
                    value={values.ph} error={errors.ph} touched={touched.ph} />
                </View>
                <View style={styles.halfWidth}>
                  <InputField label="EC (dS/m)" keyboardType="numeric"
                    onChangeText={handleChange('ec')} onBlur={handleBlur('ec')}
                    value={values.ec} error={errors.ec} touched={touched.ec} />
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.halfWidth}>
                  <InputField label="Org. Carbon (%)" keyboardType="numeric"
                    onChangeText={handleChange('organicCarbon')} onBlur={handleBlur('organicCarbon')}
                    value={values.organicCarbon} error={errors.organicCarbon} touched={touched.organicCarbon} />
                </View>
                <View style={styles.halfWidth}>
                  <InputField label="NO3-N (ppm)" keyboardType="numeric"
                    onChangeText={handleChange('no3n')} onBlur={handleBlur('no3n')}
                    value={values.no3n} />
                </View>
              </View>
            </FormSection>

            {/* SECTION D: Water Management */}
            <FormSection title="Water Management" icon="water">
              <DropdownSelector 
                label="Irrigation Level" options={IRRIGATION_LEVELS} theme={theme}
                value={values.irrigation} onChange={(val) => setFieldValue('irrigation', val)}
                error={touched.irrigation && errors.irrigation}
              />
            </FormSection>

            {/* SECTION E: Vegetation Health (NDVI) */}
            <FormSection title="NDVI (May to Nov)" icon="leaf">
              <Text style={styles.helperText}>Enter values between 0 and 1 for the 8 time-points.</Text>
              <View style={styles.gridContainer}>
                {[1,2,3,4,5,6,7,8].map((num, idx) => (
                  <View key={num} style={styles.gridItem}>
                    <InputField 
                      label={`T${num}`} keyboardType="numeric"
                      value={values.ndviValues[idx]}
                      onChangeText={(val) => {
                        const newNdvi = [...values.ndviValues];
                        newNdvi[idx] = val;
                        setFieldValue('ndviValues', newNdvi);
                      }}
                    />
                  </View>
                ))}
              </View>
            </FormSection>

            {/* SECTION F: Genetic Markers (Optional) */}
            <TouchableOpacity 
              style={styles.advancedToggle} 
              onPress={() => setShowAdvanced(!showAdvanced)}
            >
              <Text style={styles.advancedToggleText}>
                {showAdvanced ? 'Hide Genetic Markers' : 'Show Genetic Markers (Advanced)'}
              </Text>
              <MaterialCommunityIcons name={showAdvanced ? "chevron-up" : "chevron-down"} size={24} color={theme.colors.primary} />
            </TouchableOpacity>

            {showAdvanced && (
              <FormSection title="Genetic Markers (SNPs)" icon="dna">
                {SNP_MARKERS.map((marker, idx) => (
                  <View key={marker.id} style={styles.markerRow}>
                    <Text style={styles.markerLabel}>{marker.label}</Text>
                    <View style={styles.alleleContainer}>
                      {SNP_ALLELES.map(allele => (
                        <TouchableOpacity
                          key={allele.value}
                          style={[
                            styles.alleleChip,
                            values.snpMarkers[idx] === allele.value && { backgroundColor: theme.colors.secondary, borderColor: theme.colors.secondary }
                          ]}
                          onPress={() => {
                            const newSnps = [...values.snpMarkers];
                            newSnps[idx] = allele.value;
                            setFieldValue('snpMarkers', newSnps);
                          }}
                        >
                          <Text style={[styles.alleleText, values.snpMarkers[idx] === allele.value && { color: '#fff' }]}>
                            {allele.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                ))}
              </FormSection>
            )}

            <Button 
              mode="contained" 
              onPress={handleSubmit} 
              style={styles.submitButton}
              contentStyle={styles.submitButtonContent}
              labelStyle={styles.submitButtonLabel}
            >
              PREDICT YIELD
            </Button>
            
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5DC',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  loadingSub: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  formContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionCard: {
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  dropdownContainer: {
    marginBottom: 16,
  },
  dropdownLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  dropdownScroll: {
    flexDirection: 'row',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  chipText: {
    color: '#333',
  },
  errorText: {
    color: '#B00020',
    fontSize: 12,
    marginTop: 4,
  },
  helperText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '23%',
  },
  advancedToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    marginBottom: 16,
  },
  advancedToggleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  markerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  markerLabel: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  alleleContainer: {
    flexDirection: 'row',
  },
  alleleChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    marginLeft: 8,
  },
  alleleText: {
    fontSize: 12,
    color: '#333',
  },
  submitButton: {
    marginTop: 16,
    borderRadius: 8,
    backgroundColor: '#2E7D32',
  },
  submitButtonContent: {
    paddingVertical: 8,
  },
  submitButtonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default PredictionFormScreen;
