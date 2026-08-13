// import { Request, Response, NextFunction } from 'express';
import {Request,Response,NextFunction} from 'express'
// import { GraphService } from '../services/graphService';
import { GraphService } from '../services/graphService';

export const getFullGraph = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await GraphService.getFullGraph();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const searchReferrals = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, skill } = req.query;
    if (!userId || !skill) {
      return res.status(400).json({ error: 'userId and skill query parameters are required.' });
    }
    const results = await GraphService.searchReferrals(userId as string, skill as string);
    res.json(results);
  } catch (error) {
    next(error);
  }
};