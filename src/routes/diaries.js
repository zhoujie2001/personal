const express = require('express');
const router = express.Router();
const diaryController = require('../controllers/diaryController');
const { auth } = require('../middleware/auth');

// 所有日记路由都需要认证
router.use(auth);

router.get('/', diaryController.getAll);
router.get('/:id', diaryController.getById);
router.post('/', diaryController.create);
router.put('/:id', diaryController.update);
router.delete('/:id', diaryController.delete);

module.exports = router;
