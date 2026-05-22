/**
 * TaskListController — uses $scope style (NOT controllerAs)
 *
 * Manages the full task list with filtering, sorting, and bulk operations.
 * Demonstrates legacy patterns: $scope assignment, $rootScope.$broadcast,
 * callback-style $http, and manual DOM interaction.
 */

app.controller('TaskListController', ['$scope', '$rootScope', '$location', 'TaskService', 'NotificationService',
  function ($scope, $rootScope, $location, TaskService, NotificationService) {

    $scope.tasks = [];
    $scope.filteredTasks = [];
    $scope.loading = true;
    $scope.searchQuery = '';
    $scope.selectedStatus = 'all';
    $scope.selectedPriority = 'all';
    $scope.selectedCategory = 'all';
    $scope.sortField = 'updatedAt';
    $scope.sortReverse = true;
    $scope.selectedTasks = [];

    // Available filter options
    $scope.statuses = ['all', 'todo', 'in-progress', 'done'];
    $scope.priorities = ['all', 'critical', 'high', 'medium', 'low'];
    $scope.categories = [];

    // Load tasks
    TaskService.getAllTasks().then(function (tasks) {
      $scope.tasks = tasks;
      $scope.loading = false;

      // Extract unique categories
      var cats = {};
      tasks.forEach(function (t) { cats[t.category] = true; });
      $scope.categories = ['all'].concat(Object.keys(cats).sort());

      // Apply filters after data loads
      $scope.applyFilters();
    }, function () {
      $scope.error = 'Failed to load tasks';
      $scope.loading = false;
    });

    // Legacy pattern: $scope.$watch with multiple expressions concatenated
    // This is fragile and hard to maintain — React's useEffect with deps is cleaner
    $scope.$watchGroup(
      ['searchQuery', 'selectedStatus', 'selectedPriority', 'selectedCategory', 'sortField', 'sortReverse'],
      function () {
        $scope.applyFilters();
      }
    );

    $scope.applyFilters = function () {
      var filtered = $scope.tasks.slice();

      // Text search
      if ($scope.searchQuery) {
        var query = $scope.searchQuery.toLowerCase();
        filtered = filtered.filter(function (task) {
          return task.title.toLowerCase().indexOf(query) !== -1 ||
            task.description.toLowerCase().indexOf(query) !== -1 ||
            task.assignee.toLowerCase().indexOf(query) !== -1;
        });
      }

      // Status filter
      if ($scope.selectedStatus !== 'all') {
        filtered = filtered.filter(function (task) {
          return task.status === $scope.selectedStatus;
        });
      }

      // Priority filter
      if ($scope.selectedPriority !== 'all') {
        filtered = filtered.filter(function (task) {
          return task.priority === $scope.selectedPriority;
        });
      }

      // Category filter
      if ($scope.selectedCategory !== 'all') {
        filtered = filtered.filter(function (task) {
          return task.category === $scope.selectedCategory;
        });
      }

      // Sort
      filtered.sort(function (a, b) {
        var aVal = a[$scope.sortField];
        var bVal = b[$scope.sortField];

        if (typeof aVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }

        if (aVal < bVal) return $scope.sortReverse ? 1 : -1;
        if (aVal > bVal) return $scope.sortReverse ? -1 : 1;
        return 0;
      });

      $scope.filteredTasks = filtered;
    };

    $scope.viewTask = function (taskId) {
      $location.path('/tasks/' + taskId);
    };

    $scope.toggleSort = function (field) {
      if ($scope.sortField === field) {
        $scope.sortReverse = !$scope.sortReverse;
      } else {
        $scope.sortField = field;
        $scope.sortReverse = false;
      }
    };

    $scope.getSortIcon = function (field) {
      if ($scope.sortField !== field) return '';
      return $scope.sortReverse ? '▼' : '▲';
    };

    // Bulk operations — legacy pattern using $rootScope.$broadcast
    $scope.toggleTaskSelection = function (taskId) {
      var idx = $scope.selectedTasks.indexOf(taskId);
      if (idx === -1) {
        $scope.selectedTasks.push(taskId);
      } else {
        $scope.selectedTasks.splice(idx, 1);
      }
    };

    $scope.isSelected = function (taskId) {
      return $scope.selectedTasks.indexOf(taskId) !== -1;
    };

    $scope.bulkUpdateStatus = function (newStatus) {
      if ($scope.selectedTasks.length === 0) return;

      $scope.selectedTasks.forEach(function (taskId) {
        TaskService.updateTaskStatus(taskId, newStatus);
      });

      // Legacy cross-component communication via $rootScope
      $rootScope.$broadcast('tasks:updated');
      NotificationService.success($scope.selectedTasks.length + ' tasks updated to ' + newStatus);
      $scope.selectedTasks = [];

      // Reload
      TaskService.getAllTasks().then(function (tasks) {
        $scope.tasks = tasks;
      });
    };

    $scope.getStatusClass = function (status) {
      var classes = {
        'todo': 'status-todo',
        'in-progress': 'status-in-progress',
        'done': 'status-done'
      };
      return classes[status] || '';
    };

    // Cleanup — but using the old $scope.$on('$destroy') pattern
    $scope.$on('$destroy', function () {
      // Nothing to clean up in this case, but the pattern is here
    });
  }
]);
