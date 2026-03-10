// import { AuthProvider, useAuth } from './contexts/AuthContext'
// import PorlaLanding from './components/PorlaLoading'
// import PorlaWeb from './components/PorlaWeb'
// import Login from './pages/Login'

// function AppContent() {
//   const { user, loading } = useAuth()

//   if (loading) {
//     return (
//       <div style={{ 
//         display: 'flex', justifyContent: 'center', alignItems: 'center', 
//         height: '100vh', background: '#fdf8f5' 
//       }}>
//         <div style={{ textAlign: 'center' }}>
//           <div style={{ fontSize: 48, marginBottom: 20 }}>🌸</div>
//           <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24 }}>
//             Porla yuklanmoqda...
//           </div>
//         </div>
//       </div>
//     )
//   }

//   // Agar foydalanuvchi kirgan bo'lsa, asosiy ilovani ko'rsat
//   if (user) {
//     return <PorlaWeb />
//   }

//   // Aks holda landing page (va login/register uchun link)
//   // Biz landing page ni ko'rsatamiz, undagi "Boshlash" tugmasi login sahifasiga yo'naltiradi
//   return <PorlaLanding />
// }

// function App() {
//   return (
//     <AuthProvider>
//       <AppContent />
//     </AuthProvider>
//   )
// }

// export default App

// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import PorlaLanding from './components/PorlaLanding'
import PorlaWeb from './components/PorlaWeb'
import Login from './pages/Login'
import './App.css'

// Himoyalangan route uchun wrapper
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>🌸</div>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16 }}>Yuklanmoqda...</div>
      </div>
    </div>
  ) // yoki loader ko'rsatish
  if (!user) return <Navigate to="/login" replace />
  return children
}

// Ommaviy route (agar kirgan bo‘lsa dashboardga o‘tkazib yuboradi)
function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  const { search } = useLocation();
  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>🌸</div>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16 }}>Yuklanmoqda...</div>
      </div>
    </div>
  )
  // If user is present but came from sign out, keep on login page
  const urlParams = new URLSearchParams(search)
  const justSignedOut = urlParams.get('signed_out') === '1'
  if (user && !justSignedOut) return <Navigate to="/dashboard" replace />
  return children
}

function AppContent() {
  return (
    <Routes>
      {/* Landing sahifa – hamma uchun ochiq */}
      <Route path="/" element={<PorlaLanding />} />

      {/* Login – faqat kirmaganlar uchun */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      {/* Dashboard – faqat kirganlar uchun */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <PorlaWeb />
          </ProtectedRoute>
        }
      />

      {/* Noma’lum yo‘nalish – bosh sahifaga */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App