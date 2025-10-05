const express = require('express');
const router = express.Router();
const controller = require('../controllers/productionController');
const auth = require('../middleware/auth');

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/', auth.verifyAdmin, controller.create);
router.put('/:id', auth.verifyAdmin, controller.update);
router.delete('/:id', auth.verifyAdmin, controller.remove);

module.exports = router;
