/**
 * Custom filters for the TaskFlow app
 *
 * AngularJS filters are a concept that doesn't exist in React —
 * they become utility functions or inline expressions during migration.
 */

// timeAgo — converts ISO date string to relative time
app.filter('timeAgo', [function () {
  return function (dateString) {
    if (!dateString) return '';

    var date = new Date(dateString);
    var now = new Date();
    var seconds = Math.floor((now - date) / 1000);

    var intervals = [
      { label: 'year', seconds: 31536000 },
      { label: 'month', seconds: 2592000 },
      { label: 'week', seconds: 604800 },
      { label: 'day', seconds: 86400 },
      { label: 'hour', seconds: 3600 },
      { label: 'minute', seconds: 60 }
    ];

    for (var i = 0; i < intervals.length; i++) {
      var interval = intervals[i];
      var count = Math.floor(seconds / interval.seconds);
      if (count >= 1) {
        return count + ' ' + interval.label + (count > 1 ? 's' : '') + ' ago';
      }
    }

    return 'just now';
  };
}]);

// capitalize — capitalizes first letter of each word
app.filter('capitalize', [function () {
  return function (input) {
    if (!input) return '';
    return input.replace(/\b\w/g, function (char) {
      return char.toUpperCase();
    });
  };
}]);

// truncate — truncates text to specified length with ellipsis
app.filter('truncate', [function () {
  return function (input, length) {
    if (!input) return '';
    length = length || 100;
    if (input.length <= length) return input;
    return input.substring(0, length) + '...';
  };
}]);

// statusLabel — converts status slug to display label
app.filter('statusLabel', [function () {
  var labels = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'done': 'Done'
  };
  return function (status) {
    return labels[status] || status;
  };
}]);
