import DateTimePicker from '@react-native-community/datetimepicker'; // Import thư viện lịch
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Platform // Cần import để xử lý UI khác nhau giữa iOS/Android
  ,




  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import LoginInput from "../../components/LoginInput";
import PrimaryButton from "../../components/PrimaryButton";
import { authScreenStyles as styles } from "../../constants/authScreenStyles";
import { colors, typography } from "../../constants/theme";

export default function RegisterScreen() {
  const router = useRouter();

  // State form
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [gender, setGender] = useState("");
  
  // State cho Date Picker
  const [dateOfBirth, setDateOfBirth] = useState(new Date()); // Lưu object Date để xử lý logic
  const [showDatePicker, setShowDatePicker] = useState(false); // Ẩn/hiện lịch
  const [dobText, setDobText] = useState(""); // Lưu string để hiển thị lên Input (VD: "20/11/1995")

  const [loading, setLoading] = useState(false);

  // Hàm xử lý khi chọn ngày
  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || dateOfBirth;
    
    // Trên Android, sau khi chọn xong cần ẩn picker đi ngay
    if (Platform.OS === 'android') {
        setShowDatePicker(false);
    }

    if (event.type === 'set' || Platform.OS === 'ios') {
        setDateOfBirth(currentDate);
        // Format ngày thành chuỗi DD/MM/YYYY để hiển thị
        let fDate = currentDate.getDate() + '/' + (currentDate.getMonth() + 1) + '/' + currentDate.getFullYear();
        setDobText(fDate);
    }
  };

  // Hàm toggle lịch (cho iOS cần xử lý nút Done nếu muốn, ở đây làm đơn giản)
  const toggleDatepicker = () => {
    setShowDatePicker(!showDatePicker);
  };

  const handleRegister = async () => {
    // ---------------------------------------------------------
    // BƯỚC 1: VALIDATION (Kiểm tra dữ liệu đầu vào phía Client)
    // ---------------------------------------------------------
    if (!fullname || !gender || !dateOfBirth || !email || !password || !confirmPassword) {
      alert("Vui lòng điền đầy đủ thông tin"); // Tốt hơn nên dùng Toast hoặc Text đỏ dưới input
      return;
    }

    if (password !== confirmPassword) {
      alert("Mật khẩu xác nhận không khớp");
      return;
    }

    if (password.length < 6) {
      alert("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    // Bắt đầu loading để chặn người dùng bấm nút nhiều lần
    setLoading(true);

    try {
      // ---------------------------------------------------------
      // BƯỚC 2: PREPARE PAYLOAD (Chuẩn bị cục dữ liệu để gửi đi)
      // ---------------------------------------------------------
      // API thường yêu cầu ngày tháng dạng ISO (YYYY-MM-DD) thay vì object Date gốc
      const formattedDate = dateOfBirth.toISOString().split('T')[0]; 
      
      const payload = {
        fullName: fullname.trim(), // Xóa khoảng trắng thừa 2 đầu
        email: email.trim().toLowerCase(), // Email thường viết thường
        password: password,
        gender: gender,
        dob: formattedDate, // Ví dụ: "1995-11-20"
      };

      console.log("Dữ liệu gửi lên API:", payload);

      // ---------------------------------------------------------
      // BƯỚC 3: CALL API (Thay thế setTimeout bằng fetch/axios)
      // ---------------------------------------------------------
      
      /* VÍ DỤ NẾU DÙNG FETCH (Bỏ comment phần này để dùng thật):
      const response = await fetch('https://your-backend.com/api/auth/register', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
          throw new Error(data.message || 'Đăng ký thất bại');
      }
      */

      // --- GIẢ LẬP API (MOCK) ---
      // Giả vờ đợi 1 giây như đang gọi mạng
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Giả sử API trả về thành công
      // ---------------------------------------------------------

      // ---------------------------------------------------------
      // BƯỚC 4: HANDLE SUCCESS (Xử lý khi thành công)
      // ---------------------------------------------------------
      console.log("Đăng ký thành công!");
      
      // Ở đây bạn có thể:
      // 1. Thông báo thành công
      // 2. Lưu token vào AsyncStorage (nếu API trả về token đăng nhập luôn)
      // 3. Điều hướng sang màn hình tiếp theo
      router.push("/(home)/HealthInfo");

    } catch (error: any) {
      // ---------------------------------------------------------
      // BƯỚC 5: HANDLE ERROR (Xử lý lỗi)
      // ---------------------------------------------------------
      console.error("Lỗi đăng ký:", error);
      
      // Hiển thị thông báo lỗi cụ thể từ Server trả về (nếu có)
      alert(error.message || "Đăng ký thất bại, vui lòng thử lại sau.");
      
    } finally {
      // Luôn tắt loading dù thành công hay thất bại để người dùng thao tác tiếp
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* ... Logo và Header giữ nguyên ... */}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sign Up</Text>

          <View style={styles.inputsContainer}>
            {/* 1. Full Name */}
            <LoginInput
              placeholder="Full Name"
              value={fullname}
              onChangeText={setFullname}
              editable={!loading}
            />

            {/* 2. Email */}
            <LoginInput
              placeholder="Email Address"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
              autoCapitalize="none"
            />

            {/* 3. Password */}
            <LoginInput
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />

            {/* 4. Confirm Password */}
            <LoginInput
              placeholder="Confirm Password"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              editable={!loading}
            />

            {/* 5. Date of Birth - ĐÃ SỬA ĐỔI */}
            <View style={localStyles.datePickerContainer}>
                <Text style={localStyles.sectionLabel}>Health Profile</Text>
                
                {/* Dùng TouchableOpacity bọc LoginInput để bắt sự kiện click */}
                <TouchableOpacity onPress={toggleDatepicker} activeOpacity={0.8}>
                    {/* View chặn sự kiện pointerEvents để input bên trong không focus được */}
                    <View pointerEvents="none">
                        <LoginInput
                            placeholder="Date of Birth (DD/MM/YYYY)"
                            value={dobText} // Hiển thị chuỗi ngày đã format
                            editable={false} // Quan trọng: Không cho nhập tay
                            // Thêm icon lịch nếu component LoginInput hỗ trợ props icon
                        />
                    </View>
                </TouchableOpacity>

                {/* Component Lịch */}
                {showDatePicker && (
                    <DateTimePicker
                        testID="dateTimePicker"
                        value={dateOfBirth}
                        mode="date"
                        is24Hour={true}
                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                        onChange={onChangeDate}
                        maximumDate={new Date()} // Không cho chọn ngày tương lai
                      style={localStyles.datePicker} // Style riêng cho iOS nếu cần
                    />
                )}
                
                {/* Nút "Done" cho iOS vì Picker iOS hiển thị dạng spinner không tự đóng */}
                {showDatePicker && Platform.OS === 'ios' && (
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                        <TouchableOpacity 
                            style={[localStyles.iosButton, { backgroundColor: '#f0f0f0' }]}
                            onPress={() => setShowDatePicker(false)}
                        >
                             <Text style={{ color: colors.textBody }}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[localStyles.iosButton, { backgroundColor: colors.primary }]}
                            onPress={() => setShowDatePicker(false)}
                        >
                             <Text style={{ color: 'white', fontWeight: 'bold' }}>Done</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            {/* 6. Gender */}
            <View style={localStyles.pickerContainer}>
              <Text style={localStyles.pickerLabel}>Gender</Text>
              <View style={localStyles.genderOptions}>
                {["Male", "Female", "Other"].map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      localStyles.genderButton,
                      gender === option.toLowerCase() && localStyles.genderButtonActive,
                    ]}
                    onPress={() => setGender(option.toLowerCase())}
                  >
                    <Text
                      style={[
                        localStyles.genderButtonText,
                        gender === option.toLowerCase() && localStyles.genderButtonTextActive,
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

          </View>
          
          {/* ... Buttons và Footer giữ nguyên ... */}
          <PrimaryButton title="Sign Up" onPress={handleRegister} loading={loading} />
          
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const localStyles = StyleSheet.create({
  // ... Các style cũ giữ nguyên ...
  sectionLabel: {
    fontSize: 12,
    fontFamily: typography.fontFamilyBold,
    color: colors.primary,
    marginBottom: 8,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  pickerContainer: {
    marginBottom: 24,
    marginTop: 8,
  },
  datePickerContainer: {
    marginBottom: 16,
  },
  // Style cho DateTimePicker trên iOS/Android nếu cần
  datePicker: {
    width: '100%',
  },
  pickerLabel: {
    fontSize: 13,
    fontFamily: typography.fontFamilyMedium,
    color: colors.inputPlaceholder,
    marginBottom: 12,
  },
  // Style cho nút Gender
  genderOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4, 
  },
  genderButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.inputUnderline,
    alignItems: "center",
    backgroundColor: '#FAFAFA'
  },
  genderButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  genderButtonText: {
    fontSize: 12,
    fontFamily: typography.fontFamilyMedium,
    color: colors.textBody,
  },
  genderButtonTextActive: {
    color: "white",
    fontFamily: typography.fontFamilyBold,
  },
  // Style mới cho iOS DatePicker buttons
  iosButton: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      marginLeft: 8,
      marginBottom: 10
  }
});