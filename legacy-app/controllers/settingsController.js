/**
 * SettingsController — uses $scope style
 *
 * User preferences panel. Demonstrates ng-model two-way binding,
 * localStorage interaction, and form save patterns.
 */

app.controller('SettingsController', ['$scope', 'UserService', 'NotificationService',
  function ($scope, UserService, NotificationService) {

    $scope.settings = {
      displayName: '',
      email: '',
      notifications: {
        email: true,
        browser: false,
        taskAssigned: true,
        taskCompleted: true,
        commentAdded: false
      },
      display: {
        tasksPerPage: 10,
        defaultView: 'list',
        showCompletedTasks: true,
        compactMode: false
      },
      theme: 'light'
    };

    $scope.saving = false;
    $scope.saved = false;
    $scope.themes = ['light', 'dark', 'auto'];
    $scope.viewOptions = ['list', 'board', 'timeline'];
    $scope.pageSizeOptions = [10, 25, 50, 100];

    // Load saved settings
    UserService.getCurrentUser().then(function (user) {
      $scope.settings.displayName = user.name;
      $scope.settings.email = user.email;
    });

    // Legacy: load from localStorage manually
    var savedPrefs = localStorage.getItem('taskflow_preferences');
    if (savedPrefs) {
      try {
        var prefs = JSON.parse(savedPrefs);
        angular.merge($scope.settings.notifications, prefs.notifications || {});
        angular.merge($scope.settings.display, prefs.display || {});
        $scope.settings.theme = prefs.theme || 'light';
      } catch (e) {
        // Silently ignore corrupted localStorage data
      }
    }

    $scope.saveSettings = function () {
      $scope.saving = true;
      $scope.saved = false;

      // Legacy: simulate async save with $timeout-like behavior
      var prefsToSave = {
        notifications: $scope.settings.notifications,
        display: $scope.settings.display,
        theme: $scope.settings.theme
      };

      try {
        localStorage.setItem('taskflow_preferences', JSON.stringify(prefsToSave));

        // Simulate network delay
        setTimeout(function () {
          $scope.$apply(function () {
            $scope.saving = false;
            $scope.saved = true;
            NotificationService.success('Settings saved');

            // Hide success message after 3 seconds
            setTimeout(function () {
              $scope.$apply(function () {
                $scope.saved = false;
              });
            }, 3000);
          });
        }, 500);
      } catch (e) {
        $scope.saving = false;
        NotificationService.error('Failed to save settings');
      }
    };

    $scope.resetDefaults = function () {
      $scope.settings.notifications = {
        email: true,
        browser: false,
        taskAssigned: true,
        taskCompleted: true,
        commentAdded: false
      };
      $scope.settings.display = {
        tasksPerPage: 10,
        defaultView: 'list',
        showCompletedTasks: true,
        compactMode: false
      };
      $scope.settings.theme = 'light';
      NotificationService.success('Settings reset to defaults');
    };

    // Legacy: $scope.$watch to apply theme class to body
    $scope.$watch('settings.theme', function (newTheme) {
      // Legacy DOM manipulation via angular.element
      angular.element(document.body).removeClass('theme-light theme-dark theme-auto');
      angular.element(document.body).addClass('theme-' + newTheme);
    });
  }
]);
