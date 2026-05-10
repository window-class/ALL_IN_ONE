import express from 'express';  
import authController from '../controllers/authController.js'; 
import auth from '../middleware/auth.js'; // Our authentication middleware
const router = express.Router(); 
// @route   POST api/auth/register 
// @desc    Register user 
// @access  Public 
router.post('/register', authController.register); 
// @route   POST api/auth/login 
// @desc    Authenticate user & get token 
// @access  Public 
router.post('/login', authController.login); 
// @route   GET api/auth/user 
// @desc    Get logged in user data (private route, requires token) 
// @access  Private 
router.get('/user', auth, authController.getAuthenticatedUser); // 'auth' middleware protects this route 
export default router;