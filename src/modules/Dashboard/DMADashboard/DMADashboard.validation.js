const { z } = require('zod');

const dmaDashboardQuerySchema = z.object({
  ulbId: z.union([z.coerce.number().int().positive(), z.literal('ALL'), z.literal('')]).optional()
}).passthrough();

const lastSyncDateQuerySchema = z.object({
  ulbId: z.union([z.coerce.number().int().positive(), z.literal('ALL'), z.literal('')]).optional()
}).passthrough();

/**
 * Schema for RTS ULB Wise data fetching
 * Returns corporation-wise RTS application status breakdown
 */
const rtsULBWiseQuerySchema = z.object({
  // Optional filters for RTS ULB Wise data
}).passthrough();

const rtsULBDeptWiseQuerySchema = z.object({
  ulbId: z.coerce.number().int().positive({ message: "ulbId must be a positive integer" })
}).passthrough();

const rtsULBServiceWiseQuerySchema = z.object({
  ulbId: z.coerce.number().int().positive({ message: "ulbId must be a positive integer" }),
  deptId: z.coerce.number().int().positive({ message: "deptId must be a positive integer" })
}).passthrough();

const rtsStatusWiseQuerySchema = z.object({
  status: z.string({ message: "status is required" }),
  ulbId: z.coerce.number().int().positive({ message: "ulbId must be a positive integer" }).optional()
}).passthrough();

const rtsApplicationDetailQuerySchema = z.object({
  dept: z.coerce.number().int().positive({ message: "dept must be a positive integer" }),
  status: z.string({ message: "status is required" }),
  ulbId: z.coerce.number().int().positive({ message: "ulbId must be a positive integer" }).optional()
}).passthrough();


/**
 * Schema for ULB (Corporation) list fetching
 * No parameters required
 */
const ulbListQuerySchema = z.object({}).passthrough();

/**
 * Schema for DMA Dashboard data fetching
 * Returns modules with metrics and color-coded status based on data freshness
 */
const monthwiseFetchQuerySchema = z.object({
  // ulbId=0 means ALL corporations (Oracle procedure treats 0 as "no filter")
  // ulbId>0 means a specific corporation
  ulbId: z.union([z.coerce.number().int().min(0), z.literal('ALL'), z.literal('')]).optional(),
  flag: z.string().optional()
}).passthrough();

/**
 * Schema for Water Tax Total Demand fetching
 * ulbId: defaults to 1670 if omitted
 * fromDate: DD-Mon-YYYY string, defaults to '01-Apr-2026'
 */
const waterTaxTotalDemandQuerySchema = z.object({
  ulbId: z.union([z.coerce.number().int().min(0), z.literal('ALL'), z.literal('')]).optional(),
  fromDate: z.string().optional()
}).passthrough();

/**
 * Schema for Estate property stats fetching
 * ulbId: 0 or 'ALL' for all corporations, or positive number
 */
const estateStatsQuerySchema = z.object({
  ulbId: z.union([z.coerce.number().int().min(0), z.literal('ALL'), z.literal('')]).optional()
}).passthrough();

const dhuleDashboardFetchQuerySchema = z.object({

  ulbid: z.union([
    z.coerce.number().int().positive(),
    z.literal('ALL'),
    z.literal('')
  ]).optional(),

  userId: z.string().optional(),

  flag: z.string().optional(),

  startdt: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .or(z.literal(''))
    .optional(),

  enddt: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .or(z.literal(''))
    .optional(),

  status: z.string().optional(),

  statusid: z.string().optional()

}).passthrough();

module.exports = {
  dmaDashboardQuerySchema,
  lastSyncDateQuerySchema,
  ulbListQuerySchema,
  rtsULBWiseQuerySchema,
  rtsULBDeptWiseQuerySchema,
  rtsULBServiceWiseQuerySchema,
  rtsStatusWiseQuerySchema,
  rtsApplicationDetailQuerySchema,
  monthwiseFetchQuerySchema,
  waterTaxTotalDemandQuerySchema,
  estateStatsQuerySchema,
  dhuleDashboardFetchQuerySchema
};
