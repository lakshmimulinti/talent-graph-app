import { Router } from 'express';
// import { getFullGraph, searchReferrals } from '../controllers/graphController';
import { getFullGraph,searchReferrals } from '../controllers/graphController';

const router = Router();

router.get('/full', getFullGraph);
router.get('/search', searchReferrals);

export default router;