// Định nghĩa kiểu Song dựa trên bảng 'songs' bạn tạo trong Supabase
export interface Song {
  id: string;
  user_id: string;
  title: string;
  artist: string;
  song_path: string;  // Path trong Storage
  image_path: string; // Path trong Storage
}