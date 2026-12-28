// What a step says to pilots whose sticks only know on and off: "slowly" and "a little" mean short taps there.
import { L } from '../../core/i18n';
import type { L10n } from '../../core/types';

export const TAPS: Record<string, L10n> = {
  'The drone is held on the pad. Move one axis at a time, all the way.':
    L('The drone is held on the pad. Push one direction at a time and hold it for a second.', 'The drone is held on the pad. Push one direction at a time and hold it for a second.'),
  'Open the throttle slowly until the drone lifts, then hold it between half a metre and three metres.':
    L('Hold the left stick up until the drone lifts, then let go: it stays at that height. Stay between half a metre and three metres.', 'Hold the left stick up until the drone lifts, then let go: it stays at that height. Stay between half a metre and three metres.'),
  'Reduce the throttle a little and let it sink. On the ground: throttle to zero, then disarm.':
    L('Short taps down with the left stick until it touches the ground. Then hold it down for a second and stop the motors.', 'Short taps down with the left stick until it touches the ground. Then hold it down for a second and stop the motors.'),
  'One lap to the right along the line. Both sticks to the right, the right one also a little forward.':
    L('One lap to the right along the line. Short taps: right stick forward to move, then right to lean, and left stick right to turn the nose. Let go between taps.', 'One lap to the right along the line. Short taps: right stick forward to move, then right to lean, and left stick right to turn the nose. Let go between taps.'),
  'The same to the left. Most pilots have a weak side, find yours.':
    L('The same to the left, with short taps. Let go between taps.', 'The same to the left, with short taps. Let go between taps.'),
  'To the right again, with more speed: lean more and add throttle as you lean.':
    L('To the right again, with more speed: longer taps forward and right. Let go of the left stick up and down: the height holds itself.', 'To the right again, with more speed: longer taps forward and right. Let go of the left stick up and down: the height holds itself.'),
};
export const forDigital = (text: L10n): L10n => TAPS[text.en] ?? text;
