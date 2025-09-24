import { useState, useRef } from "react"
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, StyleSheet } from "react-native"

const { width, height } = Dimensions.get("window")

// Mock components to replace the UI components
const Card = ({ children, style }: any) => <View style={[styles.card, style]}>{children}</View>

const Badge = ({ children, style }: any) => (
  <View style={[styles.badge, style]}>
    <Text style={styles.badgeText}>{children}</Text>
  </View>
)

const Button = ({ children, onPress, style, variant }: any) => (
  <TouchableOpacity
    style={[styles.button, variant === "outline" ? styles.buttonOutline : styles.buttonPrimary, style]}
    onPress={onPress}
  >
    <Text style={[styles.buttonText, variant === "outline" ? styles.buttonTextOutline : styles.buttonTextPrimary]}>
      {children}
    </Text>
  </TouchableOpacity>
)

// Mock icons (you can replace with react-native-vector-icons)
const Eye = () => <Text style={styles.icon}>👁</Text>
const Heart = () => <Text style={styles.icon}>🤍</Text>
const ChevronDown = () => <Text style={styles.icon}>⬇️</Text>
const ArrowRight = () => <Text style={styles.icon}>→</Text>
const ShoppingBag = () => <Text style={styles.icon}>🛍️</Text>
const Sparkles = () => <Text style={styles.icon}>✨</Text>

export default function FashionPage() {
  const [scrollY, setScrollY] = useState(0)
  const scrollViewRef = useRef<ScrollView>(null)
  const collectionsRef = useRef<ScrollView>(null)
  const lookbookRef = useRef<ScrollView>(null)

  const handleScroll = (event: any) => {
    setScrollY(event.nativeEvent.contentOffset.y)
  }

  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true })
  }

  const scrollToCollections = () => {
    scrollViewRef.current?.scrollTo({ y: height + 100, animated: true })
  }

  const scrollToLookbook = () => {
    scrollViewRef.current?.scrollTo({ y: height * 2 + 200, animated: true })
  }

  const collections = [
    {
      title: "Autumn Elegance",
      items: "24 pieces",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&q=80",
    },
    {
      title: "Evening Luxe",
      items: "18 pieces",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop&q=80",
    },
    {
      title: "Urban Chic",
      items: "32 pieces",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=500&fit=crop&q=80",
    },
    {
      title: "Timeless Classics",
      items: "28 pieces",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop&q=80",
    },
    {
      title: "Modern Heritage",
      items: "22 pieces",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&q=80",
    },
    {
      title: "Vintage Revival",
      items: "16 pieces",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop&q=80",
    },
    {
      title: "Minimalist Chic",
      items: "20 pieces",
      image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=500&fit=crop&q=80",
    },
    {
      title: "Bohemian Dreams",
      items: "26 pieces",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop&q=80",
    },
  ]

  const lookbookImages = [
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1445205170230-053b83016050?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=180&h=240&fit=crop&q=90",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=180&h=240&fit=crop&q=90",
  ]

  const products = [
    {
      name: "Cashmere Coat",
      price: "$1,299",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Silk Evening Dress",
      price: "$899",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Leather Jacket",
      price: "$749",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Designer Handbag",
      price: "$599",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Oxford Shoes",
      price: "$449",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Wool Blazer",
      price: "$679",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Vintage Scarf",
      price: "$299",
      image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Pearl Necklace",
      price: "$899",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=400&fit=crop&q=80",
    },
    {
      name: "Suede Boots",
      price: "$549",
      image: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=300&h=400&fit=crop&q=80",
    },
  ]

  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.container}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroBackground} />
        <View style={styles.heroContent}>
          <View style={styles.heroTitle}>
            <Text style={styles.mainTitle}>ATELIER</Text>
            <View style={styles.titleDivider} />
            <Text style={styles.subtitle}>HAUTE COUTURE COLLECTION</Text>
          </View>

          <Text style={styles.heroDescription}>
            Discover timeless elegance and contemporary sophistication in our curated fashion collection
          </Text>

          <View style={styles.heroButtons}>
            <Button style={styles.primaryButton} onPress={scrollToCollections}>
              <Eye />
              <Text style={styles.buttonText}>Explore Collections</Text>
            </Button>
            <Button variant="outline" style={styles.outlineButton} onPress={scrollToLookbook}>
              <Heart />
              <Text style={styles.buttonTextOutline}>View Lookbook</Text>
            </Button>
          </View>
        </View>

        <View style={styles.chevronDown}>
          <ChevronDown />
        </View>
      </View>

      {/* Collections Section */}
      <View style={[styles.section]}>
        <View style={styles.sectionHeader}>
          <Badge style={styles.featuredBadge}>Featured</Badge>
          <Text style={styles.sectionTitle}>Signature Collections</Text>
          <Text style={styles.sectionDescription}>
            Explore our carefully curated seasonal collections that define contemporary luxury
          </Text>
        </View>

        <ScrollView
          ref={collectionsRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
          contentContainerStyle={styles.horizontalScrollContent}
          decelerationRate="fast"
          snapToInterval={344}
          snapToAlignment="start"
        >
          {collections.map((collection, index) => (
            <TouchableOpacity key={index} activeOpacity={0.9}>
              <Card style={[styles.collectionCard, { transform: [{ scale: 1 }] }]}>
                <View style={styles.collectionImageContainer}>
                  <Image source={{ uri: collection.image }} style={styles.collectionImage} />
                  <View style={styles.collectionOverlay} />
                  <View style={styles.collectionBadgeContainer}>
                    <View style={styles.collectionBadgeImproved}>
                      <Text style={styles.collectionBadgeTextImproved}>{collection.items}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.collectionContent}>
                  <Text style={styles.collectionTitle}>{collection.title}</Text>
                  <TouchableOpacity style={styles.viewCollectionButtonBrown}>
                    <Text style={styles.viewCollectionTextBrown}>View Collection</Text>
                    <ArrowRight />
                  </TouchableOpacity>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Lookbook Section */}
      <View style={[styles.section, styles.lookbookSection]}>
        <View style={styles.sectionHeader}>
          <Badge style={styles.lookbookBadge}>Lookbook</Badge>
          <Text style={styles.sectionTitle}>Fashion Gallery</Text>
          <Text style={styles.sectionDescription}>Curated moments of elegance and style inspiration</Text>
        </View>

        <View style={styles.lookbookGridRedesigned}>
          {lookbookImages.map((image, i) => (
            <TouchableOpacity key={i} style={styles.lookbookItemCompact} activeOpacity={0.8}>
              <View style={styles.lookbookFrameCompact}>
                <Image source={{ uri: image }} style={styles.lookbookImageCompact} />
                <View style={styles.lookbookOverlayCompact}>
                  <Text style={styles.lookbookOverlayText}>View</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Products Section */}
      <View style={[styles.section, styles.productsSection]}>
        <View style={styles.sectionHeader}>
          <Badge style={styles.featuredBadge}>Featured</Badge>
          <Text style={styles.sectionTitle}>Must-Have Pieces</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalScroll}
          contentContainerStyle={styles.horizontalScrollContent}
          decelerationRate="fast"
          snapToInterval={304}
          snapToAlignment="start"
        >
          {products.map((product, index) => (
            <TouchableOpacity key={index} activeOpacity={0.9}>
              <Card style={styles.productCard}>
                <View style={styles.productImageContainer}>
                  <Image source={{ uri: product.image }} style={styles.productImage} />
                  <View style={styles.productImageOverlay}>
                    <TouchableOpacity style={styles.quickViewButton}>
                      <Text style={styles.quickViewText}>Quick View</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.productContent}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productPrice}>{product.price}</Text>
                  <Button style={styles.addToCartButton}>
                    <ShoppingBag />
                    <Text style={styles.addToCartText}>Add to Cart</Text>
                  </Button>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Fashion Forward Section */}
      <View style={[styles.section, styles.fashionForwardSection]}>
        <View style={styles.fashionForwardContainerCentered}>
          <View style={styles.fashionForwardHeaderCentered}>
            <Text style={styles.fashionForwardTitle}>Fashion Forward</Text>
            <View style={styles.fashionForwardTitleUnderline} />
            <Text style={styles.fashionForwardDescription}>
              Our philosophy of timeless elegance meeting contemporary innovation
            </Text>
          </View>

          <Text style={styles.fashionForwardSubtitle}>Where timeless elegance meets contemporary innovation</Text>

          <View style={styles.attributesGridCentered}>
            {[
              { word: "Elegant", desc: "Refined sophistication" },
              { word: "Timeless", desc: "Enduring beauty" },
              { word: "Luxurious", desc: "Premium quality" },
              { word: "Sophisticated", desc: "Cultured style" },
            ].map((item, index) => (
              <TouchableOpacity
                key={item.word}
                style={[styles.attributeCardCentered, { transform: [{ rotate: `${Math.sin(index * 0.5) * 1}deg` }] }]}
                activeOpacity={0.8}
              >
                <Text style={styles.attributeText}>{item.word}</Text>
                <Text style={styles.attributeDescription}>{item.desc}</Text>
                <View style={styles.attributeAccent} />
              </TouchableOpacity>
            ))}
          </View>

          <Button style={styles.backToTopButton} onPress={scrollToTop}>
            <Sparkles />
            <Text style={styles.backToTopText}>Back to Top</Text>
          </Button>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>ATELIER</Text>
        <View style={styles.footerDivider} />
        <Text style={styles.footerText}>Crafted with passion for fashion excellence</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEFEFE", // Pure white background
  },
  heroSection: {
    height: height,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F6F0", // Warm cream background
    position: "relative",
  },
  heroBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#F8F6F0",
    opacity: 0.8,
  },
  heroContent: {
    alignItems: "center",
    paddingHorizontal: 20,
    maxWidth: width * 0.9,
    zIndex: 1,
  },
  heroTitle: {
    alignItems: "center",
    marginBottom: 50,
  },
  mainTitle: {
    fontSize: 120, // Larger, more elegant title
    fontWeight: "300", // Lighter weight for elegance
    color: "#8B4513", // Rich brown color
    letterSpacing: 8,
    textAlign: "center",
    fontFamily: "serif", // Serif font for luxury feel
  },
  titleDivider: {
    width: 150, // Longer divider
    height: 1,
    backgroundColor: "#D2691E", // Chocolate brown accent
    marginVertical: 20,
  },
  subtitle: {
    fontSize: 14,
    letterSpacing: 4,
    color: "#8B4513", // Matching brown
    textAlign: "center",
    fontWeight: "400",
  },
  heroDescription: {
    fontSize: 20, // Larger description text
    color: "#6B4423", // Darker brown for text
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 50,
    fontWeight: "300",
  },
  heroButtons: {
    flexDirection: "row",
    gap: 24, // More spacing between buttons
    flexWrap: "wrap",
    justifyContent: "center",
  },
  chevronDown: {
    position: "absolute",
    bottom: 40,
    opacity: 0.7,
  },
  section: {
    paddingVertical: 80, // More generous padding
    paddingHorizontal: 20,
  },
  lookbookSection: {
    backgroundColor: "#F8F6F0", // Alternating cream background
  },
  productsSection: {
    backgroundColor: "#FEFEFE", // White background
  },
  fashionForwardSection: {
    backgroundColor: "#F8F6F0",
    paddingVertical: 100,
  },
  sectionHeader: {
    alignItems: "center",
    marginBottom: 60, // More space below header
  },
  sectionTitle: {
    fontSize: 52, // Larger section titles
    fontWeight: "300", // Lighter weight
    color: "#8B4513", // Brown color
    textAlign: "center",
    marginBottom: 24,
    fontFamily: "serif",
  },
  sectionDescription: {
    fontSize: 18,
    color: "#6B4423", // Darker brown
    textAlign: "center",
    lineHeight: 28,
    maxWidth: width * 0.8,
    fontWeight: "300",
  },
  horizontalScroll: {
    paddingBottom: 20,
  },
  horizontalScrollContent: {
    paddingHorizontal: 20,
    paddingRight: 40,
  },
  collectionCard: {
    width: 320,
    height: 420,
    marginRight: 24,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
  },
  collectionImageContainer: {
    height: 280,
    position: "relative",
  },
  collectionImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  collectionOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: "rgba(139, 69, 19, 0.4)",
  },
  collectionBadgeContainer: {
    position: "absolute",
    bottom: 20,
    left: 20,
  },
  collectionBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  collectionContent: {
    padding: 24,
  },
  collectionTitle: {
    fontSize: 22,
    fontWeight: "400",
    color: "#8B4513",
    marginBottom: 12,
    fontFamily: "serif",
  },
  viewCollectionButtonBrown: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#8B4513",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  viewCollectionTextBrown: {
    color: "#FFFFFF",
    fontWeight: "500",
    marginRight: 8,
    fontSize: 14,
  },
  lookbookGridRedesigned: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
    paddingHorizontal: 20,
  },
  lookbookItemCompact: {
    width: (width - 80) / 3, // 3 columns instead of 2
    marginBottom: 16,
  },
  lookbookFrameCompact: {
    backgroundColor: "#FFFFFF",
    padding: 8,
    borderRadius: 12,
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    position: "relative",
  },
  lookbookImageCompact: {
    width: "100%",
    aspectRatio: 3 / 4,
    borderRadius: 6,
    resizeMode: "cover",
  },
  lookbookOverlayCompact: {
    position: "absolute",
    top: 8,
    left: 8,
    right: 8,
    bottom: 8,
    borderRadius: 6,
    backgroundColor: "rgba(139, 69, 19, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    opacity: 0,
  },
  lookbookOverlayText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 12,
    letterSpacing: 1,
  },
  productCard: {
    width: 280,
    marginRight: 24,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
  },
  productImageContainer: {
    height: 320,
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  productImageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    opacity: 0,
  },
  quickViewButton: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  quickViewText: {
    color: "#8B4513",
    fontWeight: "600",
    fontSize: 14,
    letterSpacing: 1,
  },
  productContent: {
    padding: 24,
  },
  productName: {
    fontSize: 20,
    fontWeight: "400",
    color: "#8B4513",
    marginBottom: 8,
    fontFamily: "serif",
  },
  productPrice: {
    fontSize: 24,
    fontWeight: "600",
    color: "#D2691E",
    marginBottom: 20,
  },
  addToCartButton: {
    backgroundColor: "#8B4513",
    width: "100%",
    borderRadius: 12,
  },
  addToCartText: {
    color: "#FFFFFF",
    fontWeight: "500",
    marginLeft: 8,
    fontSize: 16,
  },
  fashionForwardContainerCentered: {
    alignItems: "center",
    maxWidth: width * 0.9,
    alignSelf: "center",
    paddingHorizontal: 20,
  },
  fashionForwardHeaderCentered: {
    alignItems: "center",
    marginBottom: 30,
    textAlign: "center",
  },
  attributesGridCentered: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
    marginBottom: 60,
    alignItems: "center",
  },
  attributeCardCentered: {
    width: (width - 120) / 2,
    padding: 32,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#E6D7C3",
    alignItems: "center",
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    position: "relative",
  },
  attributeText: {
    fontSize: 18,
    fontWeight: "400",
    color: "#8B4513",
    letterSpacing: 2,
    fontFamily: "serif",
  },
  attributeDescription: {
    fontSize: 12,
    color: "#A0826D",
    textAlign: "center",
    marginTop: 8,
    fontWeight: "300",
  },
  attributeAccent: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#D2691E",
  },
  footer: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    backgroundColor: "#8B4513",
    alignItems: "center",
  },
  footerTitle: {
    fontSize: 28,
    fontWeight: "300",
    color: "#FFFFFF",
    marginBottom: 20,
    letterSpacing: 4,
    fontFamily: "serif",
  },
  footerDivider: {
    width: 100,
    height: 1,
    backgroundColor: "#D2691E",
    marginBottom: 24,
  },
  footerText: {
    fontSize: 16,
    color: "#F8F6F0",
    letterSpacing: 1,
    fontWeight: "300",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  badge: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginBottom: 20,
  },
  badgeText: {
    color: "#FFFFFF",
    fontWeight: "500",
    fontSize: 13,
    letterSpacing: 1.5,
  },
  featuredBadge: {
    backgroundColor: "#D2691E",
  },
  lookbookBadge: {
    backgroundColor: "#8B4513",
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: "#8B4513",
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonOutline: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#D2691E",
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "500",
    fontSize: 16,
    marginLeft: 8,
  },
  buttonTextPrimary: {
    color: "#FFFFFF",
  },
  buttonTextOutline: {
    color: "#D2691E",
  },
  icon: {
    fontSize: 18,
  },
  collectionBadgeImproved: {
    backgroundColor: "rgba(139, 69, 19, 0.9)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  collectionBadgeTextImproved: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 12,
    letterSpacing: 1,
  },
  fashionForwardTitle: {
    fontSize: 64,
    fontWeight: "300",
    color: "#8B4513",
    textAlign: "center",
    marginBottom: 16,
    fontFamily: "serif",
    letterSpacing: 4,
  },
  fashionForwardTitleUnderline: {
    width: 120,
    height: 2,
    backgroundColor: "#D2691E",
    alignSelf: "center",
    marginBottom: 24,
  },
  fashionForwardDescription: {
    fontSize: 18,
    color: "#6B4423",
    textAlign: "center",
    lineHeight: 28,
    fontWeight: "300",
    marginBottom: 20,
  },
  fashionForwardSubtitle: {
    fontSize: 22,
    color: "#8B4513",
    textAlign: "center",
    fontWeight: "300",
    marginBottom: 50,
    fontStyle: "italic",
  },
  primaryButton: {
    backgroundColor: "#8B4513",
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#D2691E",
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  backToTopButton: {
    backgroundColor: "#8B4513",
    paddingHorizontal: 48,
    paddingVertical: 20,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#8B4513",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  backToTopText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 18,
    marginLeft: 12,
    letterSpacing: 1,
  },
})
