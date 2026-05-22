/**
 * priorityBadge directive — inline template (inconsistent with taskCard's templateUrl)
 *
 * Small badge showing priority level with color coding.
 * Demonstrates the inconsistency of inline vs external templates
 * that commonly exists in legacy codebases.
 */

app.directive('priorityBadge', [function () {
  return {
    restrict: 'E',
    scope: {
      level: '@'
    },
    template: '<span class="badge priority-badge" ng-class="badgeClass">{{ displayText }}</span>',
    link: function (scope) {
      var config = {
        'critical': { class: 'badge-critical', text: 'CRITICAL' },
        'high': { class: 'badge-high', text: 'HIGH' },
        'medium': { class: 'badge-medium', text: 'MED' },
        'low': { class: 'badge-low', text: 'LOW' }
      };

      scope.$watch('level', function (level) {
        var c = config[level] || config['medium'];
        scope.badgeClass = c.class;
        scope.displayText = c.text;
      });
    }
  };
}]);
