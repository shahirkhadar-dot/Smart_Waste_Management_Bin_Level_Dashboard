ECOTRACK - SMART WASTE MANAGEMENT & BIN LEVEL DETECTION

HOW TO RUN
1. Extract this ZIP file.
2. Open the extracted folder.
3. Double-click index.html.
4. The dashboard opens in Chrome, Edge or another browser.

PROJECT CONCEPT
This dashboard is a front-end demonstration for the Smart Waste Management & Bin Level Detection System.
The project document describes an HC-SR04 ultrasonic sensor connected to an ESP32. The sensor measures
the distance between the bin lid and the waste surface. The ESP32 can send readings through Wi-Fi using
MQTT or HTTP to a cloud dashboard. An alert is generated when the fill level exceeds 80%.

DASHBOARD FEATURES
- Four sample bin locations.
- Fill percentage and status for each bin.
- Collection alert for bins above 80%.
- Average fill level and comparison bars.
- Responsive layout for desktop and mobile.

IMPORTANT
This is a browser-only demo with simulated readings. It does not connect to an ESP32, ultrasonic sensor,
MQTT broker, email, SMS or municipal service. The sample values are for demonstration only.
Real sensor integration requires suitable hardware, firmware and a configured IoT/cloud service.

Files: index.html, style.css, script.js, README.txt
