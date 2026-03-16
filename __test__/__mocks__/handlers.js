import { rest } from 'msw'
import {
  getHomeData,
  getReportmonitor,
  getUserData,
  impactData,
  impactDetailData,
  matchesProductDiscovery,
} from './mockData'

export const handlers = [
  rest.post('http://localhost/learning_center/impact', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        impact: impactData,
      }),
    )
  }),
  rest.post('http://localhost/learning_center/impact/detail', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(impactDetailData))
  }),
  rest.get('http://localhost/product/matches-search', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(matchesProductDiscovery))
  }),
  rest.get('http://localhost/report/get-home-details', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(getHomeData))
  }),
  rest.get('http://localhost/report/monitor', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(getReportmonitor))
  }),
  rest.get('http://localhost/user/profile', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(getUserData))
  }),
]
