// Library utama untuk koneksi ke WIFI dan Ubidots #include <WiFi.h>
#include <PubSubClient.h>
// Konfigurasi Pin ESP32
#define ledESP 2	// Output LED/Relay lokal ESP
#define buttonESP 4 // Tombol lokal ESP (misalnya limit switch)
// Konfigurasi WiFi
#define WIFI_SSID "Sejuk_2G" #define WIFI_PASSWORD "lupalagi"
// Konfigurasi Ubidots
#define UBIDOTS_TOKEN "BBUS-TzzWAM9oqDDRp3j0BQwNo0PYbqh8Cv" #define MQTT_CLIENT_NAME "RandomName"
#define DEVICE_LABEL "esp32_dnb"
#define VARIABLE_LABEL_PUBLISH "indicator_ubidots" #define VARIABLE_LABEL_SUBSCRIBE "switch_ubidots" char mqttBroker[] = "stem.ubidots.com";//atau
industrial.api.ubidots.com WiFiClient ubidots; PubSubClient client(ubidots);
// Buffer untuk payload dan topic char payload[100];
char topicPublish[150]; char topicSubscribe[100]; char str_value[10];
long int periode=0;
// Deklarasi Subrogram
void callback(char* , byte* , unsigned int ); void connectWiFi();
void connectUbidots(); void subscribeToUbidots();
void setup() {
 
Serial.begin(115200); delay(1000); pinMode(ledESP, OUTPUT); pinMode(buttonESP, INPUT_PULLUP); connectWiFi(); client.setServer(mqttBroker, 1883); client.setCallback(callback);
subscribeToUbidots();//Untuk menerima update data dari Ubidots
}
void loop() {
if (!client.connected()) { connectUbidots();
}
bool buttonState = digitalRead(buttonESP);//Baca buttonESP if(millis()-periode>=8000){ //setiap 8 detik
publishToUbidots(buttonState);//Kirim nilai tombol ke Ubidots periode=millis();
}
client.loop(); //sering update info dari ubidots (subscribe),
//jika ada update prosesnya di bagian void callback(char* topic
}//Callback saat menerima data dari Ubidots
void callback(char* topic, byte* payload, unsigned int length) { char message[length + 1];
memcpy(message, payload, length); message[length] = '\0'; Serial.print("Pesan diterima dari topic:
"); Serial.println(topic);
Serial.print("Isi pesan: "); Serial.println(message);
int nilai = atoi(message);//message.toInt() intinya konversi if (nilai == 0) digitalWrite(ledESP, LOW);
else digitalWrite(ledESP, HIGH);
}
void connectWiFi(){
Serial.print("Menghubungkan ke WiFi ");Serial.print(WIFI_SSID); WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
int s=0;
while (WiFi.status() != WL_CONNECTED) { Serial.print("."); delay(500); s++;
if (s%120==0) Serial.print("\n"+String(s/120)+" minute(s) has passed");
}
Serial.println("\nWiFi terhubung!"); Serial.print("Alamat IP: "); Serial.println(WiFi.localIP());
}
void connectUbidots() {
while (!client.connected()) {
 
Serial.println("Menghubungkan ke Ubidots MQTT...");
if (client.connect(MQTT_CLIENT_NAME, UBIDOTS_TOKEN, "")) { Serial.println("Terhubung ke Ubidots!"); client.subscribe(topicSubscribe);
} else {
Serial.print("Gagal, rc="); Serial.print(client.state()); Serial.println(" coba lagi dalam 2 detik..."); delay(2000);
}
}
}
void publishToUbidots(float value) {
sprintf(topicPublish, "/v1.6/devices/%s", DEVICE_LABEL); dtostrf(value, 4, 2, str_value); // 4 is mininum width, 2 is
precision; float value copied to str_sensor sprintf(payload, "{\"%s\": {\"value\": %s}}",
VARIABLE_LABEL_PUBLISH, str_value); Serial.print("Mengirim data ke Ubidots: "); Serial.println(payload); client.publish(topicPublish, payload);
}
void subscribeToUbidots() {
sprintf(topicSubscribe, "/v1.6/devices/%s/%s/lv", DEVICE_LABEL, VARIABLE_LABEL_SUBSCRIBE);
client.subscribe(topicSubscribe); Serial.print("Berlangganan ke topic: ");
Serial.println(topicSubscribe);
}
