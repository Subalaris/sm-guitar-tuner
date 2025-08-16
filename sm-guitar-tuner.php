<?php
/*
Plugin Name: Small Guitar Tuner
Description: A simple guitar tuner with buttons for each string.  Use the shortcode [sm_guitar_tuner] to display the tuner on any page or post.
Version: 1.0
Author: Marko Moguljak
*/

// Register the shortcode
function guitar_tuner_shortcode()
{
  // HTML structure for the guitar tuner
  $output = '
    <div class="tuner-wrapper">
        <h2 class="tuner-title">Guitar Tuner</h2>
        <div class="tuner-container">
            <button class="tuner-button" id="stringE">E</button>
            <button class="tuner-button" id="stringA">A</button>
            <button class="tuner-button" id="stringD">D</button>
            <button class="tuner-button" id="stringG">G</button>
            <button class="tuner-button" id="stringB">B</button>
            <button class="tuner-button" id="stringE1">E</button>
        </div>
    </div>';

  return $output;
}
add_shortcode('sm_guitar_tuner', 'guitar_tuner_shortcode');


function guitar_tuner_enqueue_scripts()
{
  wp_enqueue_script('guitar-tuner-js', plugin_dir_url(__FILE__) . 'script.js', array(), '1.0', true);
  wp_localize_script('guitar-tuner-js', 'guitarTunerData', array(
    'pluginUrl' => plugin_dir_url(__FILE__) 
  ));
  wp_enqueue_style('guitar-tuner-css', plugin_dir_url(__FILE__) . 'style.css');
}
add_action('wp_enqueue_scripts', 'guitar_tuner_enqueue_scripts');
