/**
 * NotificationService — factory pattern
 *
 * Toast-style notifications via $rootScope.$broadcast.
 * This is the classic AngularJS anti-pattern for cross-component
 * communication — in React, you'd use context or a state library.
 */

app.factory('NotificationService', ['$rootScope', function ($rootScope) {
  return {
    success: function (message) {
      $rootScope.$broadcast('notification:show', {
        type: 'success',
        message: message,
        icon: '\u2713'
      });
    },

    error: function (message) {
      $rootScope.$broadcast('notification:show', {
        type: 'error',
        message: message,
        icon: '\u2717'
      });
    },

    info: function (message) {
      $rootScope.$broadcast('notification:show', {
        type: 'info',
        message: message,
        icon: '\u2139'
      });
    },

    warning: function (message) {
      $rootScope.$broadcast('notification:show', {
        type: 'warning',
        message: message,
        icon: '\u26A0'
      });
    }
  };
}]);
