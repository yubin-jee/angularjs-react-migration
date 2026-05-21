/**
 * TaskFlow — Internal Task Management Dashboard
 * Built on AngularJS 1.8.x (circa 2020)
 *
 * This is the main application module. It configures routing via ngRoute
 * and registers all controllers, services, directives, and filters.
 */

// eslint-disable-next-line no-undef
var app = angular.module('taskFlowApp', ['ngRoute']);

// ---------------------------------------------------------------------------
// Route configuration — uses legacy $routeProvider (not ui-router)
// ---------------------------------------------------------------------------
app.config(['$routeProvider', '$locationProvider', function ($routeProvider, $locationProvider) {
  $routeProvider
    .when('/dashboard', {
      templateUrl: 'templates/dashboard.html',
      controller: 'DashboardController',
      controllerAs: 'dash'
    })
    .when('/tasks', {
      templateUrl: 'templates/taskList.html',
      controller: 'TaskListController'
      // NOTE: intentionally using $scope style here, not controllerAs
    })
    .when('/tasks/:taskId', {
      templateUrl: 'templates/taskDetail.html',
      controller: 'TaskDetailController',
      controllerAs: 'detail'
    })
    .when('/settings', {
      templateUrl: 'templates/settings.html',
      controller: 'SettingsController'
      // NOTE: also using $scope style
    })
    .otherwise({
      redirectTo: '/dashboard'
    });

  // Legacy apps typically don't use HTML5 mode
  $locationProvider.hashPrefix('');
}]);

// ---------------------------------------------------------------------------
// Run block — global error handling + notification listener
// ---------------------------------------------------------------------------
app.run(['$rootScope', 'NotificationService', function ($rootScope, NotificationService) {
  // Global route-change error handler
  $rootScope.$on('$routeChangeError', function (event, current, previous, rejection) {
    NotificationService.error('Failed to load page: ' + rejection);
  });

  // Listen for notification broadcasts (legacy cross-component communication pattern)
  $rootScope.$on('notification:show', function (event, data) {
    // Handled by the notification directive in the DOM
    $rootScope.activeNotification = data;
    // Auto-dismiss after 4 seconds
    setTimeout(function () {
      $rootScope.$apply(function () {
        $rootScope.activeNotification = null;
      });
    }, 4000);
  });
}]);
