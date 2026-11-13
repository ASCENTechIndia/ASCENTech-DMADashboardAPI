const express = require('express');
const validate = require('../../../middleware/validate.middleware');
const {
  getDepartmentsQuerySchema,
  getServicesQuerySchema,
  getTableDataQuerySchema,
} = require('./rtsDashboard.Validation');

const {
  getDepartments,
  getServices,
  getTableData,
} = require('./rtsDashboard.Controller');

const router = express.Router();

// 1. Departments Dropdown
router.get('/getDepartments', validate(getDepartmentsQuerySchema, { source: 'query' }), getDepartments);

// 2. Services Dropdown
router.get('/getServices', validate(getServicesQuerySchema, { source: 'query' }), getServices);

// 3. Table Data & KPI Cards Summary
router.get('/getTableData', validate(getTableDataQuerySchema, { source: 'query' }), getTableData);

module.exports = router;
