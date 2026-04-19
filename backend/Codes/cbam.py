import tensorflow.compat.v1 as tf
import tf_slim
tf.disable_v2_behavior()
from tf_slim import fully_connected, conv2d

def channel_attention(inputs, reduction_ratio=16):
    """
    Channel attention module
    """
    channel = int(inputs.get_shape()[-1])
    
    # Global Average Pooling
    avg_pool = tf.reduce_mean(inputs, axis=[1, 2], keepdims=True)
    
    # Shared MLP
    avg_pool = fully_connected(avg_pool, num_outputs=channel // reduction_ratio, activation_fn=tf.nn.relu)
    avg_pool = fully_connected(avg_pool, num_outputs=channel, activation_fn=None)
    
    # Global Max Pooling for channel attention is often included in full CBAM, but keeping it
    # lightweight here as requested. Adding it back for completeness of a standard CBAM.
    max_pool = tf.reduce_max(inputs, axis=[1, 2], keepdims=True)
    max_pool = fully_connected(max_pool, num_outputs=channel // reduction_ratio, activation_fn=tf.nn.relu)
    max_pool = fully_connected(max_pool, num_outputs=channel, activation_fn=None)
    
    scale = tf.nn.sigmoid(avg_pool + max_pool)
    scale = tf.reshape(scale, [-1, 1, 1, channel])
    return inputs * scale

def spatial_attention(inputs, kernel_size=7):
    """
    Spatial attention module
    """
    # Average pooling and max pooling along the channel axis
    avg_pool = tf.reduce_mean(inputs, axis=-1, keepdims=True)
    max_pool = tf.reduce_max(inputs, axis=-1, keepdims=True)
    
    concat = tf.concat([avg_pool, max_pool], axis=-1)
    
    # Convolution to generate spatial attention map
    attention = conv2d(concat, num_outputs=1, kernel_size=kernel_size, activation_fn=tf.nn.sigmoid, padding='SAME')
    
    return inputs * attention

def cbam_block(inputs, reduction_ratio=16, kernel_size=7):
    """
    CBAM: Convolutional Block Attention Module
    """
    with tf.variable_scope('cbam'):
        x = channel_attention(inputs, reduction_ratio)
        x = spatial_attention(x, kernel_size)
    return x
