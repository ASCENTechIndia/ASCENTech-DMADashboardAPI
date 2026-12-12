const { fetchDashboardData, fetchLastSyncDateData, fetchULBListData, fetchRTSULBWise, fetchRTSULBDeptWise, fetchRTSULBServiceWise, fetchRTSStatusWise, fetchRTSApplicationDetail, fetchMonthwiseData, fetchWaterTaxTotalDemandData, fetchEstateStatsData ,fetchDhuleDashboardDataService } = require('./DMADashboard.service');
const { logApiSuccess, logApiError } = require('../../../utils/log');

/**
 * Controller handler for fetching DMA Dashboard data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function dmaDashboardHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'DMA Dashboard request initiated');
    return await fetchDashboardData(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'DMA Dashboard error');
    return next(error);
  }
}

/**
 * Controller handler for fetching ULB (Corporation) list
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function ulbListHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'ULB List request initiated');
    return await fetchULBListData(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'ULB List fetch error');
    return next(error);
  }
}

/**
 * Controller handler for fetching RTS ULB Wise data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function rtsULBWiseHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'RTS ULB Wise data request initiated');
    return await fetchRTSULBWise(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'RTS ULB Wise data error');
    return next(error);
  }
}

/**
 * Controller handler for fetching RTS ULB Department Wise data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function rtsULBDeptWiseHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'RTS ULB Dept Wise data request initiated');
    return await fetchRTSULBDeptWise(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'RTS ULB Dept Wise data error');
    return next(error);
  }
}

/**
 * Controller handler for fetching RTS ULB Service Wise data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function rtsULBServiceWiseHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'RTS ULB Service Wise data request initiated');
    return await fetchRTSULBServiceWise(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'RTS ULB Service Wise data error');
    return next(error);
  }
}

/**
 * Controller handler for fetching RTS Status Wise data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function rtsStatusWiseHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'RTS Status Wise data request initiated');
    return await fetchRTSStatusWise(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'RTS Status Wise data error');
    return next(error);
  }
}

/**
 * Controller handler for fetching RTS Application Detail data
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function rtsApplicationDetailHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'RTS Application Detail data request initiated');
    return await fetchRTSApplicationDetail(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'RTS Application Detail data error');
    return next(error);
  }
}

/**
 * Controller handler for fetching Last Sync Date
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function lastSyncDateHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'Last Sync Date request initiated');
    return await fetchLastSyncDateData(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'Last Sync Date error');
    return next(error);
  }
}


/**
 * Controller handler for fetching monthwise data
 */
async function  monthwiseFetchHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'Monthwise Fetch request initiated');
    return await fetchMonthwiseData(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'Monthwise Fetch error');
    return next(error);
  }
}

/**
 * Controller handler for fetching Water Tax Total Demand
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function waterTaxTotalDemandHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'Water Tax Total Demand request initiated');
    return await fetchWaterTaxTotalDemandData(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'Water Tax Total Demand error');
    return next(error);
  }
}

/**
 * Controller handler for fetching Estate property stats
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware
 */
async function estateStatsHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'Estate Stats request initiated');
    return await fetchEstateStatsData(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'Estate Stats error');
    return next(error);
  }
}

async function dhuleDashboardFetchHandler(req, res, next) {
  try {
    logApiSuccess(req, 200, {}, 'Dhule Dashboard Fetch request initiated');

    return await fetchDhuleDashboardDataService(req, res);
  } catch (error) {
    logApiError(req, 500, error.message, 'Dhule Dashboard Fetch error');
    return next(error);
  }
}



module.exports = {
  monthwiseFetchHandler,
  dmaDashboardHandler,
  lastSyncDateHandler,
  ulbListHandler,
  rtsULBWiseHandler,
  rtsULBDeptWiseHandler,
  rtsULBServiceWiseHandler,
  rtsStatusWiseHandler,
  rtsApplicationDetailHandler,
  waterTaxTotalDemandHandler,
  estateStatsHandler,
  dhuleDashboardFetchHandler,
  dhuleDashboardFetchHandler
};
