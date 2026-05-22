/**
 * DashboardController — uses controllerAs syntax ("dash")
 *
 * Displays summary stats: task counts by status, team velocity,
 * recent activity feed. Heavy use of $scope.$watch for derived state.
 */

app.controller('DashboardController', ['$scope', 'TaskService', 'UserService',
  function ($scope, TaskService, UserService) {
    var dash = this;

    dash.loading = true;
    dash.stats = {
      total: 0,
      todo: 0,
      inProgress: 0,
      done: 0,
      critical: 0
    };
    dash.recentTasks = [];
    dash.categoryBreakdown = [];
    dash.teamMembers = [];

    // Load dashboard data
    TaskService.getAllTasks().then(function (tasks) {
      dash.tasks = tasks;
      dash.loading = false;
    }, function (err) {
      dash.error = 'Failed to load dashboard data';
      dash.loading = false;
    });

    // Legacy pattern: $scope.$watch on controller property to compute derived state
    // In React, this would just be useMemo or computed inline
    $scope.$watch(function () {
      return dash.tasks;
    }, function (tasks) {
      if (!tasks) return;

      dash.stats.total = tasks.length;
      dash.stats.todo = tasks.filter(function (t) { return t.status === 'todo'; }).length;
      dash.stats.inProgress = tasks.filter(function (t) { return t.status === 'in-progress'; }).length;
      dash.stats.done = tasks.filter(function (t) { return t.status === 'done'; }).length;
      dash.stats.critical = tasks.filter(function (t) { return t.priority === 'critical'; }).length;

      // Category breakdown for the chart
      var categories = {};
      tasks.forEach(function (t) {
        categories[t.category] = (categories[t.category] || 0) + 1;
      });
      dash.categoryBreakdown = Object.keys(categories).map(function (key) {
        return { name: key, count: categories[key] };
      });

      // Recent tasks (sorted by updatedAt, top 5)
      dash.recentTasks = tasks.slice().sort(function (a, b) {
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      }).slice(0, 5);

      // Team workload
      var members = {};
      tasks.forEach(function (t) {
        if (!members[t.assignee]) {
          members[t.assignee] = { name: t.assignee, active: 0, completed: 0 };
        }
        if (t.status === 'done') {
          members[t.assignee].completed++;
        } else {
          members[t.assignee].active++;
        }
      });
      dash.teamMembers = Object.keys(members).map(function (key) {
        return members[key];
      });
    }, true); // deep watch — known performance concern in AngularJS

    // Completion percentage
    dash.getCompletionRate = function () {
      if (!dash.stats.total) return 0;
      return Math.round((dash.stats.done / dash.stats.total) * 100);
    };

    // Priority distribution for visual bar
    dash.getPriorityClass = function (priority) {
      var classes = {
        'critical': 'priority-critical',
        'high': 'priority-high',
        'medium': 'priority-medium',
        'low': 'priority-low'
      };
      return classes[priority] || 'priority-medium';
    };

    // Current user greeting
    UserService.getCurrentUser().then(function (user) {
      dash.currentUser = user;
    });
  }
]);
