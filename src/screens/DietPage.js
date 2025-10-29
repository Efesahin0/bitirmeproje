import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Layout from '../components/Layout'

const DietPage = () => {
  return (
    <Layout>
    <View style={styles.container}>
      <Text>DietPage</Text>
    </View>
    </Layout>
  )
}

export default DietPage

const styles = StyleSheet.create({  
    container:{ 
        flex: 1,
        justifyContent:'center',
        alignItems:'center',
    },

})