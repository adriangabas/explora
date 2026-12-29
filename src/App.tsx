
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Favorites from './pages/Favorites';
import DestinationDetails from './pages/DestinationDetails';

import { FavoritesProvider } from './context/FavoritesContext';
import { ThemeProvider } from './context/ThemeContext';

import './App.css';

function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>

                <FavoritesProvider>

                    <Header />

                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/destinos" element={<Destinations />} />
                        <Route path="/favoritos" element={<Favorites />} />
                        <Route
                            path="/destinos/:id"
                            element={<DestinationDetails />}
                        />
                    </Routes>

                </FavoritesProvider>

            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
