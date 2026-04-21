# MSE Aggregator (QuantumLink)

A professional platform for aggregating Micro & Small Enterprise (MSE) production capacity for high-volume GeM tenders.

## Local Development Setup

1. **Prerequisites**: Ensure you have Node.js 18+ installed.
2. **Environment Variables**:
   - Create a `.env` file in the root directory.
   - Follow the template in `.env` and fill in your Firebase credentials.
   - You can get these from the [Firebase Console](https://console.firebase.google.com/) > Project Settings > General > Your Apps.
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Run the App**:
   ```bash
   npm run dev
   ```
5. **Database Setup**:
   - Enable **Firestore Database** in your Firebase console.
   - Enable **Authentication** (Email/Password).
   - Use the rules provided in `firestore.rules` for prototyping.

## Key Features
- **Real-time Marketplace**: Live stock updates using Firestore listeners.
- **AI Spec Assistant**: Generate technical specs using Genkit and Gemini.
- **Admin Dashboard**: Track "Committed Capacity" held by MSE partners.
- **MSE Portal**: Claim production units and track fulfillment status.