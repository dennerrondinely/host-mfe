/**
 * @format
 */

import { AppRegistry, Platform } from 'react-native';
import { ScriptManager, Script, Federated } from '@callstack/repack/client';

import App from './App';
import { name as appName } from './app.json';


AppRegistry.registerComponent(appName, () => App);
