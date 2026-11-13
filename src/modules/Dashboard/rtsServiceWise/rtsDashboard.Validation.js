const { z } = require('zod');

// 1. Departments query schema
const getDepartmentsQuerySchema = z.object({
  ulbId: z.coerce.number().optional(),
}).passthrough();

// 2. Services query schema
const getServicesQuerySchema = z.object({
  ulbId: z.coerce.number().optional(),
  deptId: z.coerce.number().optional(),
}).passthrough();

// 3. Table data query schema
const getTableDataQuerySchema = z.object({
  ulbId: z.coerce.number().optional(),
  deptId: z.coerce.number().optional(),
  serviceId: z.coerce.number().optional(),
  fromDate: z.string().optional(),
  toDate: z.string().optional(),
  status: z.string().optional(),
}).passthrough();

module.exports = {
  getDepartmentsQuerySchema,
  getServicesQuerySchema,
  getTableDataQuerySchema,
};
