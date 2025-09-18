# what3words + PostGIS Integration Guide for Kasi Eats

## Why what3words is Perfect for South African Food Delivery

### Market Evidence & Success Stories

**Proven Success in SA**: Picup now asks all customers for the 3 word address of their delivery location. A 3 word address refers to a precise 3m x 3m square, allowing customers to request delivery to a specific entrance or part of a property

**Township Applications**: Gateway Health Institute provides healthcare and community services in disadvantaged areas across South Africa. what3words is a location reference system based on a global grid of 57 trillion 3mx3m squares

**Real Impact**: The average response time for KwaNdengezi is 2 to 3 hours, but often the waits are far longer. In an emergency, every second counts and lives have been lost waiting for an ambulance - what3words solved this.

**SA Language Support**: And later this year what3words will be launching in isiZulu, isiXhosa and Afrikaans, allowing more South Africans to get deliveries to their 3 word address in their native language

### Key Benefits for Kasi Eats

1. **Township Delivery**: 45% of SA adults live in townships/informal settlements with no formal addresses
2. **Customer Trust**: Precise 3m x 3m location accuracy builds confidence in delivery
3. **Driver Efficiency**: In a test delivery run recently conducted from RTT Group company Courierit's premises in Longmeadow, Johannesburg to Sandton Central, the driver using 3 word addresses achieved a time productivity improvement of 44% and a distance improvement of 35%
4. **Offline Capability**: what3words functions without a data connection. This solves a perpetual constraint when in remote areas with poor connectivity
5. **Local Relevance**: Simpler, more common words are allocated to more populated areas that speak that language, while the longer, more complicated words are used in unpopulated areas

## Technical Architecture Overview

### Database Schema Design with what3words + PostGIS

```sql
-- Enhanced customer addresses table with what3words integration
CREATE TABLE customer_addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Traditional address fields
    label VARCHAR(100), -- "Home", "Work", "Gogo's place"
    address_line_1 TEXT,
    address_line_2 TEXT,
    suburb VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    province VARCHAR(100) NOT NULL,
    postal_code VARCHAR(10),
    
    -- PostGIS location data (WGS84)
    location GEOMETRY(POINT, 4326) NOT NULL,
    
    -- what3words integration
    what3words_address VARCHAR(255), -- e.g., "plans.backer.toned"
    what3words_language VARCHAR(5) DEFAULT 'en', -- en, af, zu, xh
    what3words_verified_at TIMESTAMP WITH TIME ZONE,
    what3words_accuracy_meters DECIMAL(5,2) DEFAULT 3.0,
    
    -- Address quality indicators
    address_source address_source_type DEFAULT 'user_input',
    address_confidence DECIMAL(3,2) DEFAULT 0.5, -- 0.0 to 1.0
    has_formal_address BOOLEAN DEFAULT false,
    
    -- Delivery metadata
    delivery_instructions TEXT,
    landmark_description TEXT, -- "Blue gate near spaza shop"
    contact_person VARCHAR(200), -- Local contact for complex locations
    contact_phone VARCHAR(20),
    
    -- Verification and usage
    is_verified BOOLEAN DEFAULT false,
    verified_by_delivery BOOLEAN DEFAULT false,
    successful_deliveries INTEGER DEFAULT 0,
    failed_deliveries INTEGER DEFAULT 0,
    last_delivery_attempt TIMESTAMP WITH TIME ZONE,
    
    -- Default address management
    is_default BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order delivery locations with what3words
CREATE TABLE order_delivery_locations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    
    -- Snapshot of delivery location at order time
    address_text TEXT NOT NULL,
    location GEOMETRY(POINT, 4326) NOT NULL,
    
    -- what3words at time of order
    what3words_address VARCHAR(255),
    what3words_language VARCHAR(5) DEFAULT 'en',
    what3words_verified BOOLEAN DEFAULT false,
    
    -- Customer provided details
    delivery_instructions TEXT,
    landmark_description TEXT,
    contact_person VARCHAR(200),
    contact_phone VARCHAR(20),
    
    -- Driver feedback
    driver_notes TEXT,
    delivery_difficulty delivery_difficulty DEFAULT 'normal',
    actual_location GEOMETRY(POINT, 4326), -- Where delivery actually happened
    location_accuracy_rating INTEGER CHECK (location_accuracy_rating BETWEEN 1 AND 5),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- what3words cache table for performance
CREATE TABLE what3words_cache (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    what3words_address VARCHAR(255) NOT NULL,
    language VARCHAR(5) NOT NULL,
    
    -- Coordinate data
    latitude DECIMAL(11, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    location GEOMETRY(POINT, 4326) NOT NULL,
    
    -- Metadata from API
    country VARCHAR(2),
    nearest_place VARCHAR(255),
    bounding_box JSONB, -- Store full bounding box
    
    -- Cache management
    api_response JSONB, -- Full API response for debugging
    cached_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() + INTERVAL '30 days',
    access_count INTEGER DEFAULT 1,
    last_accessed TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(what3words_address, language)
);

-- Reverse geocoding cache (coordinates to what3words)
CREATE TABLE reverse_what3words_cache (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    location GEOMETRY(POINT, 4326) NOT NULL,
    precision_meters INTEGER DEFAULT 3, -- Cache precision level
    
    -- what3words data
    what3words_address VARCHAR(255) NOT NULL,
    language VARCHAR(5) NOT NULL DEFAULT 'en',
    
    -- API metadata
    country VARCHAR(2),
    nearest_place VARCHAR(255),
    api_response JSONB,
    
    -- Cache management
    cached_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() + INTERVAL '30 days',
    access_count INTEGER DEFAULT 1,
    last_accessed TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Delivery zones with what3words landmarks
CREATE TABLE delivery_zones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    province VARCHAR(100) NOT NULL,
    
    -- Zone boundaries (PostGIS polygon)
    boundary GEOMETRY(POLYGON, 4326) NOT NULL,
    center_point GEOMETRY(POINT, 4326) NOT NULL,
    
    -- what3words landmarks for zone
    zone_landmarks JSONB, -- Array of what3words addresses for key locations
    
    -- Delivery metadata
    average_delivery_time INTEGER, -- minutes
    difficulty_rating delivery_difficulty DEFAULT 'normal',
    requires_local_guide BOOLEAN DEFAULT false,
    local_contact_required BOOLEAN DEFAULT false,
    
    -- Operational status
    is_active BOOLEAN DEFAULT true,
    service_level service_level DEFAULT 'standard',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enum types
CREATE TYPE address_source_type AS ENUM ('user_input', 'what3words_api', 'google_maps', 'driver_correction', 'customer_verification');
CREATE TYPE delivery_difficulty AS ENUM ('easy', 'normal', 'challenging', 'requires_guide');
CREATE TYPE service_level AS ENUM ('standard', 'premium', 'restricted');

-- Indexes for performance
CREATE INDEX idx_customer_addresses_location ON customer_addresses USING GIST (location);
CREATE INDEX idx_customer_addresses_what3words ON customer_addresses (what3words_address);
CREATE INDEX idx_customer_addresses_customer ON customer_addresses (customer_id);
CREATE INDEX idx_customer_addresses_city ON customer_addresses (city, province);

CREATE INDEX idx_what3words_cache_address ON what3words_cache (what3words_address, language);
CREATE INDEX idx_what3words_cache_location ON what3words_cache USING GIST (location);
CREATE INDEX idx_what3words_cache_expires ON what3words_cache (expires_at);

CREATE INDEX idx_reverse_w3w_cache_location ON reverse_what3words_cache USING GIST (location);
CREATE INDEX idx_reverse_w3w_cache_precision ON reverse_what3words_cache (precision_meters);

CREATE INDEX idx_delivery_zones_boundary ON delivery_zones USING GIST (boundary);
CREATE INDEX idx_delivery_zones_center ON delivery_zones USING GIST (center_point);
CREATE INDEX idx_delivery_zones_city ON delivery_zones (city, province);

CREATE INDEX idx_order_delivery_locations_order ON order_delivery_locations (order_id);
CREATE INDEX idx_order_delivery_locations_location ON order_delivery_locations USING GIST (location);
CREATE INDEX idx_order_delivery_locations_w3w ON order_delivery_locations (what3words_address);
```

## what3words API Integration Layer

### Node.js Service Implementation

```typescript
// services/what3wordsService.ts
import axios from 'axios';
import { Client } from 'pg';
import NodeCache from 'node-cache';

interface What3WordsCoordinates {
  lat: number;
  lng: number;
}

interface What3WordsLocation {
  words: string;
  coordinates: What3WordsCoordinates;
  country: string;
  nearestPlace: string;
  language: string;
  boundingBox: {
    northeast: What3WordsCoordinates;
    southwest: What3WordsCoordinates;
  };
}

interface What3WordsAutoSuggestResult {
  suggestions: Array<{
    words: string;
    nearestPlace: string;
    country: string;
    rank: number;
    language: string;
  }>;
}

export class What3WordsService {
  private apiKey: string;
  private baseUrl = 'https://api.what3words.com/v3';
  private dbClient: Client;
  private memoryCache: NodeCache;

  constructor(apiKey: string, dbClient: Client) {
    this.apiKey = apiKey;
    this.dbClient = dbClient;
    // Memory cache for 15 minutes (faster than DB for frequent requests)
    this.memoryCache = new NodeCache({ stdTTL: 900, checkperiod: 120 });
  }

  /**
   * Convert what3words address to coordinates with multi-level caching
   */
  async convertToCoordinates(
    words: string, 
    language: string = 'en'
  ): Promise<What3WordsLocation | null> {
    const normalizedWords = this.normalizeWords(words);
    const cacheKey = `${normalizedWords}:${language}`;

    // Level 1: Memory cache (fastest)
    const memoryResult = this.memoryCache.get<What3WordsLocation>(cacheKey);
    if (memoryResult) {
      await this.updateCacheAccess(normalizedWords, language);
      return memoryResult;
    }

    // Level 2: Database cache
    const dbResult = await this.getFromDatabaseCache(normalizedWords, language);
    if (dbResult) {
      this.memoryCache.set(cacheKey, dbResult);
      return dbResult;
    }

    // Level 3: API call
    try {
      const apiResult = await this.fetchFromAPI(normalizedWords, language);
      if (apiResult) {
        // Store in both caches
        await this.storeToDatabaseCache(apiResult);
        this.memoryCache.set(cacheKey, apiResult);
      }
      return apiResult;
    } catch (error) {
      console.error('what3words API error:', error);
      return null;
    }
  }

  /**
   * Convert coordinates to what3words with caching
   */
  async convertToWords(
    lat: number, 
    lng: number, 
    language: string = 'en'
  ): Promise<What3WordsLocation | null> {
    const precision = 3; // 3-meter precision for caching
    const roundedLat = this.roundToPrecision(lat, precision);
    const roundedLng = this.roundToPrecision(lng, precision);
    
    // Check reverse geocoding cache
    const cached = await this.getReverseFromCache(roundedLat, roundedLng, language);
    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(`${this.baseUrl}/convert-to-3wa`, {
        params: {
          coordinates: `${lat},${lng}`,
          language,
          key: this.apiKey
        }
      });

      const result: What3WordsLocation = {
        words: response.data.words,
        coordinates: response.data.coordinates,
        country: response.data.country,
        nearestPlace: response.data.nearestPlace,
        language: response.data.language,
        boundingBox: response.data.square
      };

      // Store in reverse cache
      await this.storeToReverseCache(result, precision);
      return result;
    } catch (error) {
      console.error('what3words reverse API error:', error);
      return null;
    }
  }

  /**
   * AutoSuggest for input validation and correction
   */
  async autoSuggest(
    input: string,
    focus?: { lat: number; lng: number },
    clipToCountry?: string[],
    language: string = 'en'
  ): Promise<What3WordsAutoSuggestResult> {
    try {
      const params: any = {
        input,
        language,
        key: this.apiKey
      };

      if (focus) {
        params.focus = `${focus.lat},${focus.lng}`;
      }

      if (clipToCountry) {
        params['clip-to-country'] = clipToCountry.join(',');
      }

      const response = await axios.get(`${this.baseUrl}/autosuggest`, { params });
      
      return {
        suggestions: response.data.suggestions.map((s: any) => ({
          words: s.words,
          nearestPlace: s.nearestPlace,
          country: s.country,
          rank: s.rank,
          language: s.language
        }))
      };
    } catch (error) {
      console.error('what3words autosuggest error:', error);
      return { suggestions: [] };
    }
  }

  /**
   * Validate what3words format without API call
   */
  isValidFormat(words: string): boolean {
    // Basic format validation: three words separated by dots or spaces
    const normalized = words.replace(/[\/\s]+/g, '.');
    const parts = normalized.split('.');
    
    if (parts.length !== 3) return false;
    
    // Each word should be 1-50 characters, letters only
    return parts.every(word => 
      word.length >= 1 && 
      word.length <= 50 && 
      /^[a-zA-ZÀ-ÿ]+$/.test(word)
    );
  }

  /**
   * Get delivery zone suggestions for South African cities
   */
  async getSADeliveryZoneSuggestions(city: string): Promise<string[]> {
    const focusPoints: Record<string, { lat: number; lng: number }> = {
      'johannesburg': { lat: -26.2041, lng: 28.0473 },
      'cape town': { lat: -33.9249, lng: 18.4241 },
      'durban': { lat: -29.8587, lng: 31.0218 },
      'stellenbosch': { lat: -33.9321, lng: 18.8602 },
      'george': { lat: -33.9628, lng: 22.4619 },
      'port elizabeth': { lat: -33.9608, lng: 25.6022 }
    };

    const focus = focusPoints[city.toLowerCase()];
    if (!focus) return [];

    // Get township/area specific suggestions
    const townships = [
      'taxi rank', 'community hall', 'clinic', 'school',
      'church', 'spaza shop', 'main road', 'robot'
    ];

    const suggestions: string[] = [];
    for (const landmark of townships) {
      try {
        const result = await this.autoSuggest(
          landmark,
          focus,
          ['ZA'], // Clip to South Africa
          'en'
        );
        suggestions.push(...result.suggestions.map(s => s.words));
      } catch (error) {
        console.error(`Error getting suggestions for ${landmark}:`, error);
      }
    }

    return suggestions.slice(0, 20); // Return top 20 suggestions
  }

  // Private helper methods
  private normalizeWords(words: string): string {
    return words.replace(/[\/\s]+/g, '.').toLowerCase().trim();
  }

  private async getFromDatabaseCache(
    words: string, 
    language: string
  ): Promise<What3WordsLocation | null> {
    try {
      const query = `
        SELECT words, latitude, longitude, country, nearest_place, bounding_box, language
        FROM what3words_cache 
        WHERE what3words_address = $1 AND language = $2 AND expires_at > NOW()
      `;
      
      const result = await this.dbClient.query(query, [words, language]);
      
      if (result.rows.length > 0) {
        const row = result.rows[0];
        
        // Update access count
        await this.updateCacheAccess(words, language);
        
        return {
          words: row.words,
          coordinates: {
            lat: parseFloat(row.latitude),
            lng: parseFloat(row.longitude)
          },
          country: row.country,
          nearestPlace: row.nearest_place,
          language: row.language,
          boundingBox: row.bounding_box
        };
      }
    } catch (error) {
      console.error('Database cache read error:', error);
    }
    
    return null;
  }

  private async storeToDatabaseCache(location: What3WordsLocation): Promise<void> {
    try {
      const query = `
        INSERT INTO what3words_cache (
          what3words_address, language, latitude, longitude, location,
          country, nearest_place, bounding_box, api_response
        ) VALUES ($1, $2, $3, $4, ST_SetSRID(ST_MakePoint($5, $6), 4326), $7, $8, $9, $10)
        ON CONFLICT (what3words_address, language) 
        DO UPDATE SET 
          access_count = what3words_cache.access_count + 1,
          last_accessed = NOW()
      `;
      
      await this.dbClient.query(query, [
        location.words,
        location.language,
        location.coordinates.lat,
        location.coordinates.lng,
        location.coordinates.lng, // PostGIS uses lng, lat order
        location.coordinates.lat,
        location.country,
        location.nearestPlace,
        JSON.stringify(location.boundingBox),
        JSON.stringify(location)
      ]);
    } catch (error) {
      console.error('Database cache write error:', error);
    }
  }

  private async updateCacheAccess(words: string, language: string): Promise<void> {
    try {
      const query = `
        UPDATE what3words_cache 
        SET access_count = access_count + 1, last_accessed = NOW()
        WHERE what3words_address = $1 AND language = $2
      `;
      await this.dbClient.query(query, [words, language]);
    } catch (error) {
      console.error('Cache access update error:', error);
    }
  }

  private async getReverseFromCache(
    lat: number, 
    lng: number, 
    language: string
  ): Promise<What3WordsLocation | null> {
    try {
      // Find cached result within 3 meters (what3words precision)
      const query = `
        SELECT what3words_address, country, nearest_place, api_response
        FROM reverse_what3words_cache
        WHERE ST_DWithin(
          location::geography,
          ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography,
          3
        ) AND language = $3 AND expires_at > NOW()
        ORDER BY ST_Distance(location::geography, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography)
        LIMIT 1
      `;
      
      const result = await this.dbClient.query(query, [lng, lat, language]);
      
      if (result.rows.length > 0) {
        const row = result.rows[0];
        return JSON.parse(row.api_response) as What3WordsLocation;
      }
    } catch (error) {
      console.error('Reverse cache read error:', error);
    }
    
    return null;
  }

  private async storeToReverseCache(
    location: What3WordsLocation, 
    precision: number
  ): Promise<void> {
    try {
      const query = `
        INSERT INTO reverse_what3words_cache (
          location, precision_meters, what3words_address, language,
          country, nearest_place, api_response
        ) VALUES (
          ST_SetSRID(ST_MakePoint($1, $2), 4326), $3, $4, $5, $6, $7, $8
        )
      `;
      
      await this.dbClient.query(query, [
        location.coordinates.lng,
        location.coordinates.lat,
        precision,
        location.words,
        location.language,
        location.country,
        location.nearestPlace,
        JSON.stringify(location)
      ]);
    } catch (error) {
      console.error('Reverse cache write error:', error);
    }
  }

  private async fetchFromAPI(
    words: string, 
    language: string
  ): Promise<What3WordsLocation | null> {
    const response = await axios.get(`${this.baseUrl}/convert-to-coordinates`, {
      params: {
        words,
        language,
        key: this.apiKey
      }
    });

    if (response.data.error) {
      throw new Error(response.data.error.message);
    }

    return {
      words: response.data.words,
      coordinates: response.data.coordinates,
      country: response.data.country,
      nearestPlace: response.data.nearestPlace,
      language: response.data.language,
      boundingBox: response.data.square
    };
  }

  private roundToPrecision(value: number, precision: number): number {
    // Round to precision-meter accuracy for caching
    const factor = 111320; // Approximate meters per degree at equator
    const degrees = precision / factor;
    return Math.round(value / degrees) * degrees;
  }
}
```

## API Integration Patterns

### Customer Address Management

```typescript
// routes/addresses.ts
import { Router } from 'express';
import { What3WordsService } from '../services/what3wordsService';
import { authMiddleware, validateInput } from '../middleware';

const router = Router();

// Add address with what3words support
router.post('/addresses', authMiddleware, async (req, res) => {
  try {
    const { 
      label, 
      addressText, 
      what3words, 
      language = 'en',
      deliveryInstructions,
      landmarkDescription 
    } = req.body;

    const userId = req.user.id;
    let location: any = null;
    let verifiedWhat3words: string | null = null;

    // If what3words provided, validate and convert to coordinates
    if (what3words) {
      const w3wService = new What3WordsService(process.env.WHAT3WORDS_API_KEY!, req.dbClient);
      
      if (!w3wService.isValidFormat(what3words)) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_WHAT3WORDS_FORMAT',
            message: 'Invalid what3words format. Please use format: word.word.word'
          }
        });
      }

      const w3wLocation = await w3wService.convertToCoordinates(what3words, language);
      
      if (!w3wLocation) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_WHAT3WORDS_ADDRESS',
            message: 'Invalid what3words address. Please check the three words.'
          }
        });
      }

      location = {
        lat: w3wLocation.coordinates.lat,
        lng: w3wLocation.coordinates.lng
      };
      verifiedWhat3words = w3wLocation.words;

      // Store address with what3words
      const query = `
        INSERT INTO customer_addresses (
          customer_id, label, address_line_1, location, 
          what3words_address, what3words_language, what3words_verified_at,
          delivery_instructions, landmark_description, address_source,
          address_confidence, has_formal_address
        ) VALUES ($1, $2, $3, ST_SetSRID(ST_MakePoint($4, $5), 4326), $6, $7, NOW(), $8, $9, 'what3words_api', 0.95, $10)
        RETURNING id, what3words_address, ST_X(location) as lng, ST_Y(location) as lat
      `;

      const result = await req.dbClient.query(query, [
        userId, label, addressText || '', 
        location.lng, location.lat,
        verifiedWhat3words, language,
        deliveryInstructions, landmarkDescription,
        !!addressText // has formal address if text provided
      ]);

      res.json({
        success: true,
        data: {
          id: result.rows[0].id,
          what3words: verifiedWhat3words,
          coordinates: {
            lat: result.rows[0].lat,
            lng: result.rows[0].lng
          },
          country: w3wLocation.country,
          nearestPlace: w3wLocation.nearestPlace
        }
      });

    } else {
      // Handle traditional address without what3words
      // ... existing address handling logic
    }

  } catch (error) {
    console.error('Address creation error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to create address'
      }
    });
  }
});

// what3words validation and suggestions
router.post('/addresses/validate-w3w', authMiddleware, async (req, res) => {
  try {
    const { input, city, language = 'en' } = req.body;
    const w3wService = new What3WordsService(process.env.WHAT3WORDS_API_KEY!, req.dbClient);

    // Get user's location for focus (if available)
    const userLocationQuery = `
      SELECT ST_X(location) as lng, ST_Y(location) as lat
      FROM customer_addresses 
      WHERE customer_id = $1 AND is_default = true
      LIMIT 1
    `;
    const userLocation = await req.dbClient.query(userLocationQuery, [req.user.id]);
    
    let focus: { lat: number; lng: number } | undefined;
    if (userLocation.rows.length > 0) {
      focus = {
        lat: userLocation.rows[0].lat,
        lng: userLocation.rows[0].lng
      };
    }

    const suggestions = await w3wService.autoSuggest(
      input,
      focus,
      ['ZA'], // Clip to South Africa
      language
    );

    // If input looks like a complete what3words, try to validate it
    let validation: any = null;
    if (w3wService.isValidFormat(input)) {
      const location = await w3wService.convertToCoordinates(input, language);
      if (location) {
        validation = {
          isValid: true,
          coordinates: location.coordinates,
          country: location.country,
          nearestPlace: location.nearestPlace
        };
      } else {
        validation = {
          isValid: false,
          error: 'Address not found'
        };
      }
    }

    res.json({
      success: true,
      data: {
        suggestions: suggestions.suggestions,
        validation,
        isValidFormat: w3wService.isValidFormat(input)
      }
    });

  } catch (error) {
    console.error('what3words validation error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Failed to validate what3words address'
      }
    });
  }
});

// Get nearby landmarks for township delivery
router.get('/addresses/township-landmarks/:city', authMiddleware, async (req, res) => {
  try {
    const { city } = req.params;
    const w3wService = new What3WordsService(process.env.WHAT3WORDS_API_KEY!, req.dbClient);
    
    const landmarks = await w3wService.getSADeliveryZoneSuggestions(city);
    
    res.json({
      success: true,
      data: {
        city,
        landmarks,
        count: landmarks.length
      }
    });

  } catch (error) {
    console.error('Township landmarks error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'LANDMARKS_ERROR',
        message: 'Failed to get township landmarks'
      }
    });
  }
});

export default router;
```

## Performance Optimization Strategies

### PostGIS Spatial Indexing for what3words

```sql
-- Advanced spatial indexing for what3words integration
-- 1. Spatial indexes for fast location queries
CREATE INDEX CONCURRENTLY idx_customer_addresses_location_gist 
ON customer_addresses USING GIST (location);

-- 2. Partial index for what3words addresses
CREATE INDEX CONCURRENTLY idx_customer_addresses_w3w_verified 
ON customer_addresses (what3words_address) 
WHERE what3words_address IS NOT NULL;

-- 3. Composite index for delivery efficiency
CREATE INDEX CONCURRENTLY idx_customer_addresses_delivery_composite 
ON customer_addresses (city, province, is_verified, successful_deliveries DESC);

-- 4. BRIN index for large what3words cache (time-series data)
CREATE INDEX CONCURRENTLY idx_what3words_cache_time_brin 
ON what3words_cache USING BRIN (cached_at);

-- 5. Partial GiST index for active cache entries
CREATE INDEX CONCURRENTLY idx_what3words_cache_active_location 
ON what3words_cache USING GIST (location) 
WHERE expires_at > NOW();

-- 6. Optimized reverse geocoding index
CREATE INDEX CONCURRENTLY idx_reverse_w3w_cache_location_precision 
ON reverse_what3words_cache USING GIST (location) 
WHERE precision_meters = 3;
```

### Caching Strategy Implementation

```typescript
// services/cacheOptimizer.ts
export class What3WordsCacheOptimizer {
  private dbClient: Client;

  constructor(dbClient: Client) {
    this.dbClient = dbClient;
  }

  /**
   * Cleanup expired cache entries
   */
  async cleanupExpiredCache(): Promise<void> {
    try {
      // Delete expired what3words cache
      await this.dbClient.query(`
        DELETE FROM what3words_cache 
        WHERE expires_at < NOW() - INTERVAL '7 days'
      `);

      // Delete expired reverse cache
      await this.dbClient.query(`
        DELETE FROM reverse_what3words_cache 
        WHERE expires_at < NOW() - INTERVAL '7 days'
      `);

      console.log('Cache cleanup completed');
    } catch (error) {
      console.error('Cache cleanup error:', error);
    }
  }

  /**
   * Pre-warm cache for popular delivery areas
   */
  async prewarmPopularAreas(): Promise<void> {
    try {
      // Get top delivery areas by order volume
      const popularAreas = await this.dbClient.query(`
        SELECT 
          city, province,
          ST_Centroid(ST_Collect(location)) as center,
          COUNT(*) as order_count
        FROM order_delivery_locations odl
        JOIN orders o ON odl.order_id = o.id
        WHERE o.created_at > NOW() - INTERVAL '30 days'
        GROUP BY city, province
        HAVING COUNT(*) > 10
        ORDER BY order_count DESC
        LIMIT 20
      `);

      const w3wService = new What3WordsService(process.env.WHAT3WORDS_API_KEY!, this.dbClient);

      for (const area of popularAreas.rows) {
        const lat = parseFloat(area.center.coordinates[1]);
        const lng = parseFloat(area.center.coordinates[0]);

        // Pre-cache what3words for center point
        await w3wService.convertToWords(lat, lng, 'en');
        
        // Pre-cache in local languages if applicable
        if (area.province === 'Western Cape') {
          await w3wService.convertToWords(lat, lng, 'af'); // Afrikaans
        } else if (area.province === 'KwaZulu-Natal') {
          await w3wService.convertToWords(lat, lng, 'zu'); // Zulu
        }
      }

      console.log(`Pre-warmed cache for ${popularAreas.rows.length} popular areas`);
    } catch (error) {
      console.error('Cache pre-warming error:', error);
    }
  }

  /**
   * Optimize cache performance based on usage patterns
   */
  async optimizeCachePerformance(): Promise<void> {
    try {
      // Update statistics for query planner
      await this.dbClient.query('ANALYZE what3words_cache');
      await this.dbClient.query('ANALYZE reverse_what3words_cache');
      await this.dbClient.query('ANALYZE customer_addresses');

      // Update cache priorities based on access patterns
      await this.dbClient.query(`
        UPDATE what3words_cache 
        SET expires_at = NOW() + INTERVAL '60 days'
        WHERE access_count > 10 AND last_accessed > NOW() - INTERVAL '7 days'
      `);

      console.log('Cache performance optimization completed');
    } catch (error) {
      console.error('Cache optimization error:', error);
    }
  }
}
```

## Cost Management & API Usage Optimization

### API Rate Limiting and Cost Control

```typescript
// services/apiRateLimiter.ts
import Redis from 'ioredis';

export class What3WordsRateLimiter {
  private redis: Redis;
  private apiKey: string;

  constructor(redisClient: Redis, apiKey: string) {
    this.redis = redisClient;
    this.apiKey = apiKey;
  }

  /**
   * Check if API call is within rate limits
   */
  async checkRateLimit(): Promise<{ allowed: boolean; resetTime?: number }> {
    const key = `w3w_rate_limit:${this.apiKey}`;
    const currentHour = Math.floor(Date.now() / 3600000);
    const hourKey = `${key}:${currentHour}`;

    try {
      const currentCount = await this.redis.get(hourKey);
      const count = currentCount ? parseInt(currentCount) : 0;

      // what3words Free plan: 75,000 requests/month ≈ 2,500 requests/day ≈ 100 requests/hour
      const HOURLY_LIMIT = process.env.W3W_HOURLY_LIMIT ? 
        parseInt(process.env.W3W_HOURLY_LIMIT) : 100;

      if (count >= HOURLY_LIMIT) {
        const resetTime = (currentHour + 1) * 3600000;
        return { allowed: false, resetTime };
      }

      // Increment counter
      await this.redis.multi()
        .incr(hourKey)
        .expire(hourKey, 3600)
        .exec();

      return { allowed: true };
    } catch (error) {
      console.error('Rate limiter error:', error);
      // Allow request if rate limiter fails (fail open)
      return { allowed: true };
    }
  }

  /**
   * Get current API usage statistics
   */
  async getUsageStats(): Promise<{
    currentHour: number;
    dailyUsage: number;
    monthlyUsage: number;
  }> {
    const key = `w3w_rate_limit:${this.apiKey}`;
    const currentHour = Math.floor(Date.now() / 3600000);
    const currentDay = Math.floor(Date.now() / 86400000);
    const currentMonth = new Date().getMonth();

    try {
      const [hourlyUsage, dailyUsage, monthlyUsage] = await Promise.all([
        this.redis.get(`${key}:${currentHour}`),
        this.redis.get(`${key}:day:${currentDay}`),
        this.redis.get(`${key}:month:${currentMonth}`)
      ]);

      return {
        currentHour: hourlyUsage ? parseInt(hourlyUsage) : 0,
        dailyUsage: dailyUsage ? parseInt(dailyUsage) : 0,
        monthlyUsage: monthlyUsage ? parseInt(monthlyUsage) : 0
      };
    } catch (error) {
      console.error('Usage stats error:', error);
      return { currentHour: 0, dailyUsage: 0, monthlyUsage: 0 };
    }
  }
}
```

## what3words API Pricing Considerations

### Cost Analysis for Kasi Eats

For those looking to test an integration or who simply need to collect and validate what3words addresses from their users... For businesses wanting to convert what3words addresses to coordinates at low monthly volumes

**Free Plan**: Whether you need to collect what3words addresses or convert them to coordinates, our Free plan is a great starting point
- 75,000 conversions/month
- Perfect for MVP and early growth

**Business Plans**: Starting at $99/month for higher volumes
- 1M+ conversions included
- Priority support
- Higher rate limits

**Cost Optimization Strategy**:
1. **Aggressive Caching**: 30-day cache reduces API calls by ~90%
2. **Batch Processing**: Pre-cache popular delivery areas
3. **User Input Optimization**: Use AutoSuggest to reduce invalid calls
4. **Geographic Focus**: Clip searches to South Africa only

**Estimated Monthly Costs for Kasi Eats**:
```
MVP Phase (0-1000 orders/month): FREE
Growth Phase (1000-10000 orders/month): FREE (with caching)
Scale Phase (10000+ orders/month): $99/month
```

## React Native Integration

### Customer App Implementation

```typescript
// components/What3WordsAddressInput.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { useDebouncedCallback } from 'use-debounce';

interface What3WordsSuggestion {
  words: string;
  nearestPlace: string;
  country: string;
}

interface Props {
  onAddressSelect: (address: string, coordinates: { lat: number; lng: number }) => void;
  placeholder?: string;
  language?: string;
  city?: string;
}

export const What3WordsAddressInput: React.FC<Props> = ({
  onAddressSelect,
  placeholder = "Enter three words (e.g. plans.backer.toned)",
  language = 'en',
  city
}) => {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<What3WordsSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [validation, setValidation] = useState<any>(null);

  // Debounced search to avoid excessive API calls
  const debouncedSearch = useDebouncedCallback(async (searchText: string) => {
    if (searchText.length < 3) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/addresses/validate-w3w', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify({
          input: searchText,
          city,
          language
        })
      });

      const data = await response.json();
      if (data.success) {
        setSuggestions(data.data.suggestions);
        setValidation(data.data.validation);
      }
    } catch (error) {
      console.error('what3words search error:', error);
    } finally {
      setLoading(false);
    }
  }, 300);

  useEffect(() => {
    debouncedSearch(input);
  }, [input, debouncedSearch]);

  const handleSuggestionSelect = async (suggestion: What3WordsSuggestion) => {
    setInput(suggestion.words);
    setSuggestions([]);
    
    // Convert to coordinates
    try {
      const response = await fetch('/api/addresses/validate-w3w', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify({
          input: suggestion.words,
          language
        })
      });

      const data = await response.json();
      if (data.success && data.data.validation?.isValid) {
        onAddressSelect(suggestion.words, data.data.validation.coordinates);
      }
    } catch (error) {
      console.error('Address conversion error:', error);
    }
  };

  const isValidFormat = (text: string): boolean => {
    const parts = text.replace(/[\/\s]+/g, '.').split('.');
    return parts.length === 3 && parts.every(part => part.length > 0);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.input,
            validation?.isValid === false && styles.inputError,
            validation?.isValid === true && styles.inputSuccess
          ]}
          value={input}
          onChangeText={setInput}
          placeholder={placeholder}
          autoCapitalize="none"
          autoCorrect={false}
        />
        
        {loading && (
          <ActivityIndicator size="small" color="#007AFF" style={styles.loading} />
        )}
      </View>

      {/* Format hint */}
      <Text style={styles.hint}>
        Format: word.word.word (e.g., "plans.backer.toned")
      </Text>

      {/* Validation feedback */}
      {validation && (
        <View style={styles.validation}>
          {validation.isValid ? (
            <Text style={styles.validText}>
              ✓ Valid address near {validation.nearestPlace}
            </Text>
          ) : (
            <Text style={styles.errorText}>
              ✗ Invalid what3words address
            </Text>
          )}
        </View>
      )}

      {/* Suggestions list */}
      {suggestions.length > 0 && (
        <FlatList
          data={suggestions}
          keyExtractor={(item, index) => `${item.words}-${index}`}
          style={styles.suggestionsList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.suggestionItem}
              onPress={() => handleSuggestionSelect(item)}
            >
              <Text style={styles.suggestionWords}>{item.words}</Text>
              <Text style={styles.suggestionPlace}>{item.nearestPlace}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#ff6b6b',
  },
  inputSuccess: {
    borderColor: '#51cf66',
  },
  loading: {
    position: 'absolute',
    right: 12,
  },
  hint: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    fontStyle: 'italic',
  },
  validation: {
    marginTop: 4,
  },
  validText: {
    color: '#51cf66',
    fontSize: 12,
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 12,
  },
  suggestionsList: {
    maxHeight: 200,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  suggestionWords: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  suggestionPlace: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});
```

## Implementation Roadmap

### Phase 1: Core Integration (Weeks 1-2)
1. **Database Schema**: Implement what3words tables and indexes
2. **API Service**: Build What3WordsService with caching
3. **Basic API**: Customer address endpoints with what3words support

### Phase 2: Advanced Features (Weeks 3-4)
1. **Mobile Integration**: React Native what3words components
2. **Validation**: AutoSuggest and format validation
3. **Caching Optimization**: Multi-level caching strategy

### Phase 3: SA Optimization (Weeks 5-6)
1. **Language Support**: Afrikaans, Zulu, Xhosa integration
2. **Township Features**: Landmark suggestions and area mapping
3. **Driver Tools**: what3words navigation integration

### Phase 4: Performance & Scale (Weeks 7-8)
1. **Cache Optimization**: BRIN indexes and cleanup jobs
2. **Monitoring**: API usage tracking and cost optimization
3. **Analytics**: Delivery success rate improvements

This what3words integration will give Kasi Eats a significant competitive advantage in the South African market, especially for township and informal settlement deliveries where Uber Eats struggles.