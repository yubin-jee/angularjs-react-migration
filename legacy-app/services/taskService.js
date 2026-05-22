/**
 * TaskService — factory pattern (legacy AngularJS convention)
 *
 * Handles all task CRUD operations. Uses $http to load from a local
 * JSON file (simulating a REST API). Demonstrates manual $q.defer()
 * wrapping (anti-pattern — the "deferred anti-pattern") and manual
 * cache management instead of using $http's built-in caching.
 */

app.factory('TaskService', ['$http', '$q', function ($http, $q) {
  var _cache = null;
  var _cacheTimestamp = null;
  var CACHE_TTL = 30000; // 30 seconds

  function _isCacheValid() {
    return _cache !== null && _cacheTimestamp !== null &&
      (Date.now() - _cacheTimestamp) < CACHE_TTL;
  }

  function _loadTasks() {
    if (_isCacheValid()) {
      return $q.when(_cache);
    }

    // Legacy anti-pattern: wrapping $http in $q.defer() instead of
    // returning the $http promise directly. Common in older codebases
    // that were written before the team understood promise chaining.
    var deferred = $q.defer();

    $http.get('data/tasks.json')
      .then(function (response) {
        _cache = angular.copy(response.data);
        _cacheTimestamp = Date.now();
        deferred.resolve(angular.copy(response.data));
      }, function (response) {
        deferred.reject('HTTP ' + response.status + ': Failed to load tasks');
      });

    return deferred.promise;
  }

  return {
    getAllTasks: function () {
      return _loadTasks();
    },

    getTaskById: function (id) {
      return _loadTasks().then(function (tasks) {
        var task = null;
        // Legacy: using angular.forEach instead of Array.find
        angular.forEach(tasks, function (t) {
          if (t.id === id) {
            task = t;
          }
        });
        return task;
      });
    },

    getTasksByStatus: function (status) {
      return _loadTasks().then(function (tasks) {
        return tasks.filter(function (t) {
          return t.status === status;
        });
      });
    },

    getTasksByAssignee: function (assignee) {
      return _loadTasks().then(function (tasks) {
        return tasks.filter(function (t) {
          return t.assignee === assignee;
        });
      });
    },

    updateTask: function (updatedTask) {
      // In a real app this would POST to the API
      // Here we just update the cache
      var deferred = $q.defer();

      if (_cache) {
        for (var i = 0; i < _cache.length; i++) {
          if (_cache[i].id === updatedTask.id) {
            _cache[i] = angular.copy(updatedTask);
            break;
          }
        }
      }

      // Simulate network delay
      setTimeout(function () {
        deferred.resolve(updatedTask);
      }, 200);

      return deferred.promise;
    },

    updateTaskStatus: function (taskId, newStatus) {
      if (_cache) {
        angular.forEach(_cache, function (task) {
          if (task.id === taskId) {
            task.status = newStatus;
            task.updatedAt = new Date().toISOString();
          }
        });
      }
      return $q.when(true);
    },

    clearCache: function () {
      _cache = null;
      _cacheTimestamp = null;
    }
  };
}]);
