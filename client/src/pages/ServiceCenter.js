import { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import SearchIcon from '@mui/icons-material/Search';
import EmailIcon from '@mui/icons-material/Email';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import axios from 'axios';
import { serverEndpoint } from '../config/config';

function ServiceCenter() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleSearch = async () => {
        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await axios.post(
                `${serverEndpoint}/service-center/search-noise-buds`,
                {},
                { withCredentials: true }
            );

            if (response.data.success) {
                setResult(response.data);
            } else {
                setError('Failed to fetch service center information');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'An error occurred while searching');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ position: 'relative', minHeight: '100vh', pb: { xs: 2, md: 4 } }}>
            {/* Decorative background blobs */}
            <Box className="background-blob top-right" sx={{ background: 'radial-gradient(circle at 60% 40%, #1976d2 0%, transparent 70%)' }} />
            <Box className="background-blob bottom-left" sx={{ background: 'radial-gradient(circle at 40% 60%, #43a047 0%, transparent 70%)' }} />
            
            <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 6 }, pb: 2, zIndex: 1, position: 'relative' }}>
                {/* Hero Section */}
                <Paper elevation={6} sx={{
                    p: { xs: 2, sm: 3, md: 4 },
                    mb: { xs: 2, md: 4 },
                    borderRadius: 4,
                    background: 'linear-gradient(120deg, rgba(24,32,48,0.92) 60%, rgba(34,58,94,0.92) 100%)',
                    color: '#fff',
                    boxShadow: '0 8px 32px 0 rgba(31,38,135,0.18)',
                    border: '2.5px solid #4fc3f7',
                    position: 'relative',
                    overflow: 'visible',
                }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Box sx={{
                            width: { xs: 48, sm: 56 },
                            height: { xs: 48, sm: 56 },
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #4fc3f7 0%, #223a5e 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 12px #4fc3f755',
                        }}>
                            <HeadsetMicIcon sx={{ fontSize: { xs: 28, sm: 36 }, color: '#fff' }} />
                        </Box>
                        <Box>
                            <Typography variant="h4" fontWeight={800} sx={{ 
                                color: '#fff', 
                                textShadow: '0 2px 12px #0008, 0 1px 0 #223a5e', 
                                letterSpacing: 1,
                                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.2rem' }
                            }}>
                                Noise Buds Service Center
                            </Typography>
                            <Box sx={{ 
                                height: 4, 
                                width: { xs: 40, sm: 60, md: 70 }, 
                                background: 'linear-gradient(90deg, #4fc3f7 0%, #ffb74d 100%)', 
                                borderRadius: 2, 
                                mt: 1,
                                animation: 'pulseUnderline 2.5s infinite alternate' 
                            }} />
                        </Box>
                    </Box>
                    
                    <Typography variant="subtitle1" sx={{ 
                        color: '#f3f6fd', 
                        textShadow: '0 1px 4px #0004', 
                        opacity: 1, 
                        mb: 3, 
                        fontWeight: 500,
                        fontSize: { xs: '0.98rem', sm: '1.13rem' }
                    }}>
                        Search for Noise Buds service centers and send detailed information to Sachin Kumar
                    </Typography>

                    <Button
                        variant="contained"
                        size="large"
                        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SearchIcon />}
                        onClick={handleSearch}
                        disabled={loading}
                        sx={{
                            background: 'linear-gradient(135deg, #4fc3f7 0%, #1976d2 100%)',
                            color: '#fff',
                            fontWeight: 700,
                            px: 4,
                            py: 1.5,
                            borderRadius: 3,
                            boxShadow: '0 4px 16px #4fc3f755',
                            '&:hover': {
                                background: 'linear-gradient(135deg, #1976d2 0%, #4fc3f7 100%)',
                                boxShadow: '0 6px 20px #4fc3f777',
                            },
                            '&:disabled': {
                                background: 'rgba(79, 195, 247, 0.3)',
                                color: 'rgba(255, 255, 255, 0.5)',
                            }
                        }}
                    >
                        {loading ? 'Searching...' : 'Search & Send Email'}
                    </Button>
                </Paper>

                {/* Animated underline keyframes */}
                <style>{`
                    @keyframes pulseUnderline {
                        0% { opacity: 0.7; transform: scaleX(1); }
                        100% { opacity: 1; transform: scaleX(1.15); }
                    }
                `}</style>

                {/* Results Section */}
                {error && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                        {error}
                    </Alert>
                )}

                {result && (
                    <Paper elevation={4} sx={{
                        p: { xs: 2, sm: 3, md: 4 },
                        borderRadius: 4,
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.95) 100%)',
                        boxShadow: '0 4px 24px rgba(31,38,135,0.12)',
                        border: '2px solid #81c784',
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                            <EmailIcon sx={{ fontSize: 32, color: '#43a047' }} />
                            <Typography variant="h5" fontWeight={700} sx={{ color: '#1a237e' }}>
                                Success!
                            </Typography>
                        </Box>

                        <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                            {result.message}
                        </Alert>

                        <Typography variant="h6" fontWeight={600} sx={{ mb: 2, color: '#1a237e' }}>
                            Service Center Information Summary:
                        </Typography>

                        <Box sx={{ pl: 2 }}>
                            <Typography variant="body1" sx={{ mb: 1, color: '#424242' }}>
                                <strong>Customer Care:</strong> {result.data.contactInfo.customerCare}
                            </Typography>
                            <Typography variant="body1" sx={{ mb: 1, color: '#424242' }}>
                                <strong>Email:</strong> {result.data.contactInfo.email}
                            </Typography>
                            <Typography variant="body1" sx={{ mb: 1, color: '#424242' }}>
                                <strong>Website:</strong>{' '}
                                <a href={result.data.contactInfo.website} target="_blank" rel="noopener noreferrer" style={{ color: '#1976d2' }}>
                                    {result.data.contactInfo.website}
                                </a>
                            </Typography>
                            <Typography variant="body1" sx={{ mb: 2, color: '#424242' }}>
                                <strong>Support Hours:</strong> {result.data.contactInfo.supportHours}
                            </Typography>

                            <Typography variant="h6" fontWeight={600} sx={{ mt: 3, mb: 2, color: '#1a237e' }}>
                                Service Centers ({result.data.serviceCenterLocations.length} locations):
                            </Typography>

                            {result.data.serviceCenterLocations.map((center, index) => (
                                <Paper key={index} elevation={2} sx={{ 
                                    p: 2, 
                                    mb: 2, 
                                    borderRadius: 2,
                                    background: 'rgba(255,255,255,0.8)',
                                    border: '1px solid #e0e0e0'
                                }}>
                                    <Typography variant="subtitle1" fontWeight={600} sx={{ color: '#1976d2', mb: 1 }}>
                                        {center.city}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#424242', mb: 0.5 }}>
                                        📍 {center.address}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#424242', mb: 0.5 }}>
                                        📞 {center.phone}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#424242' }}>
                                        🕒 {center.timings}
                                    </Typography>
                                </Paper>
                            ))}
                        </Box>
                    </Paper>
                )}
            </Container>
        </Box>
    );
}

export default ServiceCenter;
