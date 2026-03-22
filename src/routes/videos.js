const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const { auth } = require('../middleware/auth');

router.use(auth);

router.get('/', videoController.getAll);
router.post('/', videoController.upload);
router.put('/:id/progress', videoController.updateProgress);
router.delete('/:id', videoController.delete);

module.exports = router;
