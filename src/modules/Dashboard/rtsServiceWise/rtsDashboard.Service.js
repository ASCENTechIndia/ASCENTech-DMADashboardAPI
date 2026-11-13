const {
  repoGetDepartments,
  repoGetServices,
  repoTableData,
} = require('./rtsDashboard.repo');

/**
 * 1. Get Departments (Vibhag) by ULB
 */
async function serviceGetDepartments(ulbId = 1670) {
  return repoGetDepartments(ulbId);
}

/**
 * 2. Get Services by ULB & Department
 */
async function serviceGetServices(ulbId = 1670, deptId = null) {
  return repoGetServices(ulbId, deptId);
}

/**
 * 3. Get Table Data & KPI Summary
 */
async function serviceTableData(filters = {}) {
  return repoTableData({
    ulbId: filters.ulbId || 1670,
    deptId: filters.deptId,
    serviceId: filters.serviceId,
    fromDate: filters.fromDate,
    toDate: filters.toDate,
    status: filters.status,
  });
}

module.exports = {
  serviceGetDepartments,
  serviceGetServices,
  serviceTableData,
};
