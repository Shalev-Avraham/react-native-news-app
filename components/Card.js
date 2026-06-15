import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { styles } from '../styles/Card.styles';

export default function ArticleCard({ article }) {
  const router = useRouter();
  
  const [isBookmarked, setIsBookmarked] = useState(false);

  const toggleBookmark = () => {
    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    
    Alert.alert(
      "Foo News",
      nextState ? "Article added to your bookmarks!" : "Article removed from bookmarks!"
    );
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => router.push(`/article/${article.id}`)}
    >
      <Image source={article.image} style={styles.image} />
      
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.timestamp}>2h ago • {article.readTime}</Text>
          <Text style={styles.category}>{article.trending ? "TRENDING" : ""}</Text>
        </View>
        
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.snippet} numberOfLines={2}>{article.content}</Text>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }}>
          <Text style={styles.readMoreText}>{article.author}</Text>
          
          <TouchableOpacity 
            style={{ 
              backgroundColor: isBookmarked ? '#E5E5EA' : '#1C1C1E', 
              paddingHorizontal: 10, 
              paddingVertical: 5, 
              borderRadius: 6 
            }}
            onPress={toggleBookmark}
          >
            <Text style={{ color: isBookmarked ? '#1C1C1E' : '#FFFFFF', fontSize: 11, fontWeight: '600' }}>
              {isBookmarked ? '🔖 Bookmarked' : '➕ Bookmark'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}