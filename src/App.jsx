import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import Home from './pages/Home';
import MyBookings from './pages/MyBookings';

const App = () => {
	const [, setShowLogin] = useState(false);

	return (
		<>
			<Navbar setShowLogin={setShowLogin} />

			<Routes>
				{/* Users Routes */}
				<Route path="/" element={<Home />} />
				<Route path="/cars" element={<Cars />} />
				<Route path="/car-details/:id" element={<CarDetails />} />
				<Route path="/my-bookings" element={<MyBookings />} />
			</Routes>
			<Footer />
		</>
	);
};

export default App;
