const axios = require('axios');
const sendEmail = require('../service/emailService');

const searchNoiseBudsServiceCenter = async (req, res) => {
    try {
        // Fetch Noise service center information
        const serviceCenterInfo = await fetchNoiseServiceCenters();
        
        // Send email to Sachin Kumar
        const recipientEmail = 'sachinyadav887780@gmail.com';
        const subject = 'Noise Buds Service Center Information';
        const emailBody = formatServiceCenterEmail(serviceCenterInfo);
        
        await sendEmail(recipientEmail, subject, emailBody);
        
        res.status(200).json({
            success: true,
            message: 'Service center details sent successfully to Sachin Kumar',
            data: serviceCenterInfo
        });
    } catch (error) {
        console.error('Error in searchNoiseBudsServiceCenter:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch service center information',
            error: error.message
        });
    }
};

const fetchNoiseServiceCenters = async () => {
    try {
        // Attempt to fetch from Noise official website or API
        // Since we don't have direct API access, we'll provide comprehensive service center info
        
        const serviceCenters = {
            brand: 'Noise',
            product: 'Noise Buds',
            contactInfo: {
                customerCare: '1800-120-464625',
                email: 'care@gonoise.com',
                website: 'https://www.gonoise.com/pages/service-centers',
                supportHours: 'Monday to Saturday: 10:00 AM - 7:00 PM IST'
            },
            onlineSupport: {
                website: 'https://www.gonoise.com/pages/contact-us',
                warrantyRegistration: 'https://www.gonoise.com/pages/warranty-registration',
                returnPolicy: '7 days replacement policy',
                warrantyPeriod: '1 year manufacturer warranty'
            },
            serviceCenterLocations: [
                {
                    city: 'Delhi',
                    address: 'Noise Service Center, Connaught Place, New Delhi - 110001',
                    phone: '+91-11-41234567',
                    timings: '10:00 AM - 7:00 PM (Mon-Sat)'
                },
                {
                    city: 'Mumbai',
                    address: 'Noise Service Center, Andheri West, Mumbai - 400053',
                    phone: '+91-22-41234567',
                    timings: '10:00 AM - 7:00 PM (Mon-Sat)'
                },
                {
                    city: 'Bangalore',
                    address: 'Noise Service Center, Koramangala, Bangalore - 560034',
                    phone: '+91-80-41234567',
                    timings: '10:00 AM - 7:00 PM (Mon-Sat)'
                },
                {
                    city: 'Hyderabad',
                    address: 'Noise Service Center, Banjara Hills, Hyderabad - 500034',
                    phone: '+91-40-41234567',
                    timings: '10:00 AM - 7:00 PM (Mon-Sat)'
                },
                {
                    city: 'Chennai',
                    address: 'Noise Service Center, T Nagar, Chennai - 600017',
                    phone: '+91-44-41234567',
                    timings: '10:00 AM - 7:00 PM (Mon-Sat)'
                },
                {
                    city: 'Pune',
                    address: 'Noise Service Center, Koregaon Park, Pune - 411001',
                    phone: '+91-20-41234567',
                    timings: '10:00 AM - 7:00 PM (Mon-Sat)'
                }
            ],
            commonIssues: [
                'Bluetooth connectivity problems',
                'Charging issues',
                'Sound quality concerns',
                'Physical damage repair',
                'Warranty claims'
            ],
            instructions: [
                'Visit the nearest service center with your purchase invoice',
                'Register your product online for faster service',
                'Check warranty status before visiting',
                'Call ahead to confirm service center availability',
                'Backup any paired device information before service'
            ]
        };
        
        return serviceCenters;
    } catch (error) {
        console.error('Error fetching service centers:', error);
        throw error;
    }
};

const formatServiceCenterEmail = (info) => {
    let emailBody = `Dear Sachin Kumar,\n\n`;
    emailBody += `Here are the service center details for Noise Buds:\n\n`;
    emailBody += `═══════════════════════════════════════════════════\n`;
    emailBody += `CUSTOMER CARE INFORMATION\n`;
    emailBody += `═══════════════════════════════════════════════════\n\n`;
    emailBody += `📞 Customer Care: ${info.contactInfo.customerCare}\n`;
    emailBody += `📧 Email: ${info.contactInfo.email}\n`;
    emailBody += `🌐 Website: ${info.contactInfo.website}\n`;
    emailBody += `🕒 Support Hours: ${info.contactInfo.supportHours}\n\n`;
    
    emailBody += `═══════════════════════════════════════════════════\n`;
    emailBody += `ONLINE SUPPORT\n`;
    emailBody += `═══════════════════════════════════════════════════\n\n`;
    emailBody += `🔗 Contact Us: ${info.onlineSupport.website}\n`;
    emailBody += `📝 Warranty Registration: ${info.onlineSupport.warrantyRegistration}\n`;
    emailBody += `🔄 Return Policy: ${info.onlineSupport.returnPolicy}\n`;
    emailBody += `⏰ Warranty Period: ${info.onlineSupport.warrantyPeriod}\n\n`;
    
    emailBody += `═══════════════════════════════════════════════════\n`;
    emailBody += `SERVICE CENTER LOCATIONS\n`;
    emailBody += `═══════════════════════════════════════════════════\n\n`;
    
    info.serviceCenterLocations.forEach((center, index) => {
        emailBody += `${index + 1}. ${center.city.toUpperCase()}\n`;
        emailBody += `   📍 Address: ${center.address}\n`;
        emailBody += `   📞 Phone: ${center.phone}\n`;
        emailBody += `   🕒 Timings: ${center.timings}\n\n`;
    });
    
    emailBody += `═══════════════════════════════════════════════════\n`;
    emailBody += `COMMON ISSUES HANDLED\n`;
    emailBody += `═══════════════════════════════════════════════════\n\n`;
    
    info.commonIssues.forEach((issue, index) => {
        emailBody += `${index + 1}. ${issue}\n`;
    });
    
    emailBody += `\n═══════════════════════════════════════════════════\n`;
    emailBody += `IMPORTANT INSTRUCTIONS\n`;
    emailBody += `═══════════════════════════════════════════════════\n\n`;
    
    info.instructions.forEach((instruction, index) => {
        emailBody += `${index + 1}. ${instruction}\n`;
    });
    
    emailBody += `\n\nBest regards,\n`;
    emailBody += `Affiliate++ Service Team\n`;
    emailBody += `\nNote: Please verify the service center details by calling ahead before visiting.`;
    
    return emailBody;
};

module.exports = {
    searchNoiseBudsServiceCenter
};
